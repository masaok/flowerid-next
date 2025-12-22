#!/usr/bin/env python3
"""
Flower Identifier Model Training Script

This script downloads the TensorFlow Flowers dataset, trains a MobileNetV3-Small
model using transfer learning, and exports it to TensorFlow.js format.

Usage:
    python train.py
"""

import os
import pathlib
import subprocess
import sys

import numpy as np
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
from tensorflow.keras.applications import MobileNetV3Small

# Constants
IMG_SIZE = 224
BATCH_SIZE = 32
EPOCHS = 10
SEED = 42

DATASET_URL = "https://storage.googleapis.com/download.tensorflow.org/example_images/flower_photos.tgz"
FLOWER_LABELS = ['daisy', 'dandelion', 'roses', 'sunflowers', 'tulips']


def download_dataset():
    """Download and extract the flowers dataset."""
    print("Downloading flower dataset...")
    data_dir = keras.utils.get_file(
        origin=DATASET_URL,
        fname='flower_photos',
        untar=True,
        cache_subdir='datasets'
    )
    data_dir = pathlib.Path(data_dir)

    image_count = len(list(data_dir.glob('*/*.jpg')))
    print(f"Found {image_count} images in dataset")

    return data_dir


def create_datasets(data_dir):
    """Create train, validation, and test datasets with augmentation."""
    print("Creating datasets...")

    # Create training dataset (80%)
    train_ds = keras.utils.image_dataset_from_directory(
        data_dir,
        validation_split=0.2,
        subset="training",
        seed=SEED,
        image_size=(IMG_SIZE, IMG_SIZE),
        batch_size=BATCH_SIZE,
        label_mode='categorical'
    )

    # Create validation dataset (20% -> split into 10% val, 10% test)
    val_test_ds = keras.utils.image_dataset_from_directory(
        data_dir,
        validation_split=0.2,
        subset="validation",
        seed=SEED,
        image_size=(IMG_SIZE, IMG_SIZE),
        batch_size=BATCH_SIZE,
        label_mode='categorical'
    )

    # Split val_test into validation and test (50/50)
    val_batches = int(len(val_test_ds) * 0.5)
    val_ds = val_test_ds.take(val_batches)
    test_ds = val_test_ds.skip(val_batches)

    print(f"Class names: {train_ds.class_names}")
    print(f"Training batches: {len(train_ds)}")
    print(f"Validation batches: {len(val_ds)}")
    print(f"Test batches: {len(test_ds)}")

    return train_ds, val_ds, test_ds


def create_augmentation_layer():
    """Create data augmentation pipeline."""
    return keras.Sequential([
        layers.RandomFlip("horizontal"),
        layers.RandomRotation(0.04),  # ~15 degrees
        layers.RandomBrightness(0.1),
        layers.RandomContrast(0.1),
    ], name='augmentation')


def create_model():
    """Create the flower classification model using MobileNetV3-Small."""
    print("Creating model with MobileNetV3-Small backbone...")

    # Load pre-trained MobileNetV3-Small without classification head
    base_model = MobileNetV3Small(
        input_shape=(IMG_SIZE, IMG_SIZE, 3),
        include_top=False,
        weights='imagenet',
        include_preprocessing=True  # Built-in normalization
    )

    # Freeze all base layers
    base_model.trainable = False

    # Create augmentation layer
    augmentation = create_augmentation_layer()

    # Build the model
    inputs = keras.Input(shape=(IMG_SIZE, IMG_SIZE, 3))
    x = augmentation(inputs)
    x = base_model(x, training=False)
    x = layers.GlobalAveragePooling2D()(x)
    x = layers.Dropout(0.2)(x)
    outputs = layers.Dense(5, activation='softmax')(x)

    model = keras.Model(inputs, outputs)

    # Compile with Adam optimizer
    model.compile(
        optimizer=keras.optimizers.Adam(learning_rate=0.001),
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )

    model.summary()

    return model


def train_model(model, train_ds, val_ds):
    """Train the model with early stopping."""
    print("\nStarting training...")

    # Early stopping callback
    early_stopping = keras.callbacks.EarlyStopping(
        monitor='val_loss',
        patience=3,
        restore_best_weights=True,
        verbose=1
    )

    # Performance optimization
    AUTOTUNE = tf.data.AUTOTUNE
    train_ds = train_ds.cache().prefetch(buffer_size=AUTOTUNE)
    val_ds = val_ds.cache().prefetch(buffer_size=AUTOTUNE)

    history = model.fit(
        train_ds,
        validation_data=val_ds,
        epochs=EPOCHS,
        callbacks=[early_stopping]
    )

    return history


def evaluate_model(model, test_ds):
    """Evaluate model on test set."""
    print("\nEvaluating on test set...")

    AUTOTUNE = tf.data.AUTOTUNE
    test_ds = test_ds.cache().prefetch(buffer_size=AUTOTUNE)

    loss, accuracy = model.evaluate(test_ds)
    print(f"\nTest Loss: {loss:.4f}")
    print(f"Test Accuracy: {accuracy:.4f} ({accuracy*100:.1f}%)")

    return loss, accuracy


def save_model(model):
    """Save model as SavedModel format."""
    print("\nSaving model...")

    saved_model_path = "saved_model"
    model.export(saved_model_path)
    print(f"Model saved to {saved_model_path}/")

    return saved_model_path


def convert_to_tfjs(saved_model_path):
    """Convert SavedModel to TensorFlow.js format."""
    print("\nConverting to TensorFlow.js format...")

    tfjs_output_path = "tfjs_model"

    cmd = [
        sys.executable, "-m", "tensorflowjs_converter",
        "--input_format=tf_saved_model",
        "--output_format=tfjs_graph_model",
        saved_model_path,
        tfjs_output_path
    ]

    subprocess.run(cmd, check=True)

    print(f"TensorFlow.js model saved to {tfjs_output_path}/")

    # List output files
    print("\nGenerated files:")
    for f in sorted(pathlib.Path(tfjs_output_path).glob('*')):
        size = f.stat().st_size / 1024  # KB
        print(f"  {f.name}: {size:.1f} KB")

    return tfjs_output_path


def main():
    """Main training pipeline."""
    print("=" * 60)
    print("Flower Identifier - Model Training")
    print("=" * 60)

    # Set random seeds for reproducibility
    tf.random.set_seed(SEED)
    np.random.seed(SEED)

    # Change to script directory
    os.chdir(os.path.dirname(os.path.abspath(__file__)))

    # Step 1: Download dataset
    data_dir = download_dataset()

    # Step 2: Create datasets
    train_ds, val_ds, test_ds = create_datasets(data_dir)

    # Step 3: Create model
    model = create_model()

    # Step 4: Train model
    train_model(model, train_ds, val_ds)

    # Step 5: Evaluate on test set
    evaluate_model(model, test_ds)

    # Step 6: Save as SavedModel
    saved_model_path = save_model(model)

    # Step 7: Convert to TensorFlow.js
    tfjs_output_path = convert_to_tfjs(saved_model_path)

    print("\n" + "=" * 60)
    print("Training complete!")
    print("=" * 60)
    print(f"\nNext steps:")
    print(f"1. Copy {tfjs_output_path}/* to public/tfjs_model/")
    print(f"2. Run 'npm run dev' to test the web app")


if __name__ == "__main__":
    main()
