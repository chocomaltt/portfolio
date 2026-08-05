import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Maps technology names to their corresponding icon file names.
 * Returns the icon path for a given technology name, with fallback to "Python".
 */
export function getIconPath(techName: string): string {
  const iconMap: Record<string, string> = {
    "Python": "Python",
    "PHP": "PHP",
    "JavaScript": "JavaScript",
    "TypeScript": "TypeScript",
    "TensorFlow": "TensorFlow",
    "Keras": "Keras",
    "PyTorch": "PyTorch",
    "Ultralytics YOLO": "Ultralytics YOLO",
    "Scikit-Learn": "Scikit-Learn",
    "OpenCV": "OpenCV",
    "Mediapipe": "Mediapipe",
    "XGBoost": "XGBoost",
    "Flask": "Flask",
    "Laravel": "Laravel",
    "Astro JS": "Astro JS",
    "Flutter": "Flutter",
    "Mastra AI": "Mastra AI",
    "LangChain": "LangChain",
    "LangFuse": "LangFuse",
    "RoboFlow": "RoboFlow",
    "Puppeteer": "Puppeteer",
    "Pandas": "Pandas",
    "NumPy": "NumPy",
    "Matplotlib": "Matplotlib",
    "Seaborn": "Seaborn",
    "MySQL": "MySQL",
    "Microsoft SQL Server": "Microsoft SQL Server",
    "Firebase": "Firebase",
    "Postgres": "Postgres",
    "Supabase": "Supabase",
    "Git": "Github",
    "Docker": "Docker",
    "N8N": "N8N",
    "Node JS": "Node JS",
    "OpenRouter": "OpenRouter",
    "PyGUI": "Python",
    "Next JS": "Next JS",
    "Higgsfield Cloud API": "Higgsfield",
    "Qdrant" : "Qdrant",
    "Weights and Biases": "Weights and Biases",
  };
  
  return iconMap[techName] || "Python";
}