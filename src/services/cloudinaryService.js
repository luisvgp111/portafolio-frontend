import axios from 'axios';

const CLOUD_NAME = 'htg8fduv';
const UPLOAD_PRESET = 'portafolio-preset';

export const subirImagenCloudinary = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload-preset', UPLOAD_PRESET);

    const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        formData
    );

    return response.data.secure_url;
}