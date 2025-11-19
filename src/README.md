EcoPixel - Digital Carbon Analyzer 🌱

EcoPixel is a React-based web application designed to raise awareness about digital sustainability. It calculates the estimated carbon footprint of digital images based on file size and format, offering real-time optimization tools to reduce digital waste.

🌟 Features

Carbon Footprint Calculation: Instantly estimates the CO2 emissions associated with storing and transmitting an image file.

Sustainability Grading: Assigns a grade (A-F) based on file efficiency.

Intelligent Optimization:

Smart Conversion: Converts heavy formats (PNG/BMP) to optimized JPEGs.

Background Handling: Automatically adds a white background to transparent images during conversion to prevent artifacts.

Smart Resizing: Downscales images to web-standard resolutions (max 1600px width) to save data.

Clarity Retention: Uses perceptually-lossless compression to reduce file size by up to 80% without visible quality loss.

Privacy First: All analysis and optimization happen client-side (in your browser). No images are ever uploaded to external servers.

🛠️ Tech Stack

Frontend: React.js (Vite)

Styling: Tailwind CSS v3

Icons: Lucide React

Image Processing: HTML5 Canvas API

🚀 Getting Started

Prerequisites

Node.js (v18 or higher recommended)

npm or yarn

Installation

Clone the repository:

git clone [https://github.com/yourusername/ecopixel.git](https://github.com/yourusername/ecopixel.git)


Navigate to the project directory:

cd ecopixel


Install dependencies:

npm install


Start the development server:

npm run dev


💡 Usage

Upload: Drag and drop an image into the upload zone.

Analyze: View the sustainability report, including file size, CO2e grams, and grade.

Fix: If the grade is low, click "Fix it Now" to automatically resize, compress, and convert the image to an eco-friendly format.

Download: Save the optimized version and see exactly how much carbon you saved.

🤝 Contributing

Contributions are always welcome! Please follow these steps:

Fork the project.

Create your Feature Branch (git checkout -b feature/AmazingFeature).

Commit your changes (git commit -m 'Add some AmazingFeature').

Push to the Branch (git push origin feature/AmazingFeature).

Open a Pull Request.

📄 License

Distributed under the MIT License. See LICENSE for more information.