# SkyPatrol: AI-Powered Aerial Monitoring for Illegal Construction

## Abstract
This project introduces **SkyPatrol**, a deep learning–powered aerial monitoring system designed to detect and map illegal construction activities using drone-captured imagery. The system leverages semantic segmentation through a U-Net architecture to identify rooftops and other structural components in urban and semi-urban environments. By combining AI-driven image analysis with geospatial data, SkyPatrol provides authorities with an automated and efficient approach to monitor urban growth and prevent unauthorized construction. It demonstrates how computer vision can enhance urban governance and spatial management through intelligent automation.

## Key Objectives
- **Automated Aerial Segmentation:** Utilize U-Net-based deep learning models for accurate rooftop segmentation from drone imagery.
- **Illegal Construction Detection:** Compare segmented outputs against authorized zoning and GIS datasets to identify violations.
- **Change Detection Analysis:** Implement time-series comparison of aerial imagery to track unapproved structural expansions.
- **Cloud-Integrated Monitoring:** Enable real-time processing and visualization of segmentation outputs on a centralized dashboard.
- **Report Generation:** Generate automated alerts and summarized reports for municipal authorities.

## System Architecture
The SkyPatrol architecture is entirely software-driven, comprising three main subsystems: image acquisition, segmentation, and analysis. Aerial images captured by drones are fed into a preprocessing module where normalization, resizing, and data augmentation are performed. The processed data is then passed to the U-Net segmentation model, implemented in PyTorch, which outputs binary masks highlighting rooftops. These masks are stored in a cloud-based repository for further analysis. A comparison module evaluates these results against registered building maps to flag discrepancies indicating illegal constructions.

## Software Stack
- Python and PyTorch for model training, validation, and inference.
- OpenCV for preprocessing and post-processing of aerial images.
- Flask/Django for backend integration and web dashboard implementation.
- Google Colab for model experimentation and cloud-based training.
- Firebase or AWS S3 (optional) for image storage and retrieval.

## Methodology
SkyPatrol follows a modular software pipeline. Drone-captured images are preprocessed using OpenCV techniques like histogram equalization and noise filtering. These are then divided into training, validation, and testing datasets. A U-Net model trained on rooftop segmentation datasets learns to distinguish rooftops from other urban textures. During inference, it generates segmentation masks marking rooftop regions. A detection module compares these with existing land registry data to identify anomalies. Results are visualized through a web dashboard that highlights illegal or unauthorized zones.

## Sustainability Focus
SkyPatrol promotes sustainable urban planning by providing data-driven insights to prevent unauthorized construction, protecting green spaces and infrastructure integrity. The model is optimized using lightweight architectures such as MobileNetV3-based U-Net to reduce computational cost and energy usage. Cloud-based deployment further enhances scalability and reduces hardware dependency.

## Alignment with SDGs
SkyPatrol aligns with global Sustainable Development Goals (SDGs):
- **SDG 9:** Promotes innovation through AI-driven monitoring systems.
- **SDG 11:** Supports sustainable cities by ensuring lawful urban expansion.
- **SDG 12:** Encourages responsible resource consumption by preventing redundant construction.
- **SDG 13:** Helps preserve planned ecosystems, contributing to climate action.

## Testing and Optimization
Testing was conducted using open-source datasets such as the INRIA Aerial Image Dataset and SpaceNet Building Dataset. Model performance was evaluated using:
- Intersection over Union (IoU)
- Dice Coefficient
- Pixel Accuracy

Segmentation accuracy consistently exceeded 90% for rooftops. Optimization techniques included data augmentation, hyperparameter tuning, and model pruning to accelerate inference.

## Example Aerial Image and Segmentation Result

| Input Image | Segmented Output |
|:----------:|:----------------:|
| <img src="assets/input1.png" alt="Input 1" style="max-width:360px; width:100%; height:auto; display:block; margin:0 auto;"> | <img src="assets/output1.png" alt="Segmented 1" style="max-width:360px; width:100%; height:auto; display:block; margin:0 auto;"> |
| <img src="assets/input2.png" alt="Input 2" style="max-width:360px; width:100%; height:auto; display:block; margin:0 auto;"> | <img src="assets/output2.png" alt="Segmented 2" style="max-width:360px; width:100%; height:auto; display:block; margin:0 auto;"> |


## Future Enhancements
Planned improvements include:
- Integration of advanced change detection for temporal urban analysis.
- Development of a GIS-compatible API for urban planners.
- Real-time inference support for live drone feeds.
- Expansion of dataset diversity to improve generalization across terrains.

## Conclusion
SkyPatrol delivers a robust and scalable AI-driven solution for detecting illegal construction through rooftop segmentation. By combining drone imagery and deep learning, it overcomes limitations of manual surveying. Its adaptability, precision, and sustainability focus make it a powerful tool for smart governance and urban infrastructure management. SkyPatrol showcases the practical integration of computer vision and civic technology to support responsible city development.