import face_recognition
import numpy as np
import pickle
import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import base64
import cv2
from io import BytesIO
from PIL import Image

app = Flask(__name__)
CORS(app)

# Directory to store face encodings
DATA_DIR = "face_data"
if not os.path.exists(DATA_DIR):
    os.makedirs(DATA_DIR)

def register_face(user_id, image_data):
    """Register a new face in the system"""
    try:
        # Convert base64 to image
        image_data = image_data.split(",")[1]  # Remove data:image/jpeg;base64,
        image_bytes = base64.b64decode(image_data)
        image = Image.open(BytesIO(image_bytes))
        image = np.array(image)
        
        # Convert RGB to BGR (OpenCV format)
        if len(image.shape) == 3:
            image = cv2.cvtColor(image, cv2.COLOR_RGB2BGR)
        
        # Find face encodings
        face_encodings = face_recognition.face_encodings(image)
        
        if not face_encodings:
            return {"success": False, "error": "No face detected"}
        
        # Use the first face found
        face_encoding = face_encodings[0]
        
        # Save encoding to file
        encoding_path = os.path.join(DATA_DIR, f"{user_id}.pkl")
        with open(encoding_path, "wb") as f:
            pickle.dump(face_encoding, f)
        
        return {"success": True, "message": "Face registered successfully"}
    
    except Exception as e:
        return {"success": False, "error": str(e)}

def verify_face(image_data):
    """Verify a face against registered faces"""
    try:
        # Convert base64 to image
        image_data = image_data.split(",")[1]  # Remove data:image/jpeg;base64,
        image_bytes = base64.b64decode(image_data)
        image = Image.open(BytesIO(image_bytes))
        image = np.array(image)
        
        # Convert RGB to BGR (OpenCV format)
        if len(image.shape) == 3:
            image = cv2.cvtColor(image, cv2.COLOR_RGB2BGR)
        
        # Find face encodings in the new image
        face_encodings = face_recognition.face_encodings(image)
        
        if not face_encodings:
            return {"success": False, "error": "No face detected", "verified": False}
        
        new_encoding = face_encodings[0]
        
        # Compare with all registered faces
        best_match = None
        best_distance = 1.0  # Start with worst possible distance
        
        # Check all registered faces
        for filename in os.listdir(DATA_DIR):
            if filename.endswith(".pkl"):
                user_id = filename[:-4]  # Remove .pkl extension
                encoding_path = os.path.join(DATA_DIR, filename)
                
                with open(encoding_path, "rb") as f:
                    stored_encoding = pickle.load(f)
                
                # Compare faces
                distance = face_recognition.face_distance([stored_encoding], new_encoding)[0]
                
                if distance < best_distance:
                    best_distance = distance
                    best_match = user_id
        
        # Determine if it's a match (threshold of 0.6)
        if best_match and best_distance < 0.6:
            confidence = 1 - best_distance
            return {
                "success": True, 
                "verified": True, 
                "user_id": best_match, 
                "confidence": round(confidence, 2),
                "distance": round(best_distance, 2)
            }
        else:
            return {
                "success": True, 
                "verified": False, 
                "confidence": round(1 - best_distance, 2) if best_match else 0,
                "distance": round(best_distance, 2) if best_match else 1.0
            }
    
    except Exception as e:
        return {"success": False, "error": str(e), "verified": False}

@app.route('/register', methods=['POST'])
def register():
    """API endpoint to register a face"""
    data = request.json
    user_id = data.get('user_id')
    image_data = data.get('image')
    
    if not user_id or not image_data:
        return jsonify({"success": False, "error": "Missing user_id or image"})
    
    result = register_face(user_id, image_data)
    return jsonify(result)

@app.route('/verify', methods=['POST'])
def verify():
    """API endpoint to verify a face"""
    data = request.json
    image_data = data.get('image')
    
    if not image_data:
        return jsonify({"success": False, "error": "Missing image"})
    
    result = verify_face(image_data)
    return jsonify(result)

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({"status": "ok", "service": "face_recognition_api"})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)