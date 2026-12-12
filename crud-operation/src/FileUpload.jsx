import { useState } from "react";

function UploadFile() {

    const [file, setFile] = useState(null);
    const handleFileChange = (event) => {

        setFile(event.target.files[0]);
    };
    const handleUpload = async () => {
        if (!file) {
            alert("Please select a file");
            return;
        }
        const formData = new FormData();
        formData.append("file", file);

        try {

            const response = await fetch('http://localhost:8080/uploadFile',
                {
                    method: "POST",
                    body: formData
                }
            );
            const result = await response.text();

        } catch (error) {

        }
    };

    return (
        <div>
            <input type="file" onChange={handleFileChange} />
            {file && <p>Selected File :{file.name}</p>}

            <button onClick={handleUpload}>Upload</button>
        </div>
    );

}

export default UploadFile;