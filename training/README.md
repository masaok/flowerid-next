# Flower Identifier - Model Training

This directory contains the training script to create a flower classification model using MobileNetV3-Small with transfer learning.

## Dataset

The script automatically downloads the [TensorFlow Flowers dataset](https://storage.googleapis.com/download.tensorflow.org/example_images/flower_photos.tgz):
- **5 classes**: daisy, dandelion, roses, sunflowers, tulips
- **~3,670 images** total
- **Split**: 80% training, 10% validation, 10% test

## Model Architecture

- **Base**: MobileNetV3-Small (pretrained on ImageNet)
- **Classification head**: GlobalAveragePooling2D → Dropout(0.2) → Dense(5, softmax)
- **Input**: 224×224 RGB images

## Training

```bash
cd training
pip install -r requirements.txt
python train.py
```

### What happens:
1. Downloads the flower photos dataset (~218 MB)
2. Creates train/val/test splits with data augmentation
3. Trains for up to 10 epochs (with early stopping)
4. Evaluates on test set
5. Saves as TensorFlow SavedModel
6. Converts to TensorFlow.js format

### Output

After training, you'll have:
```
training/
├── saved_model/          # TensorFlow SavedModel
└── tfjs_model/           # TensorFlow.js format
    ├── model.json
    └── group1-shard1of1.bin
```

## Deploying to the Web App

Copy the TensorFlow.js model files to the Next.js public directory:

```bash
cp -r tfjs_model/* ../public/tfjs_model/
```

## Expected Results

With default settings, you should achieve:
- **Training accuracy**: ~90-95%
- **Test accuracy**: ~85-90%
- **Model size**: ~5-10 MB

## Customization

Edit `train.py` to adjust:
- `EPOCHS`: Number of training epochs (default: 10)
- `BATCH_SIZE`: Batch size (default: 32)
- `IMG_SIZE`: Input image size (default: 224)
- Data augmentation parameters
