import { useState } from 'react';
import { Upload, message } from 'antd';
import { FileText, Upload as UploadIcon, CheckCircle } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { setProcessing, setExtractedData, setError, setFileName } from '../store/resumeSlice';
import geminiService from '../services/geminiService';

const { Dragger } = Upload;

const FileUpload = ({ apiKey }) => {
  const dispatch = useDispatch();
  const { isProcessing, fileName } = useSelector((state) => state.resume);
  const [fileList, setFileList] = useState([]);

  const handleFileUpload = async (file) => {
    if (!apiKey) {
      message.error('Please configure your Gemini API key first');
      return false;
    }

    dispatch(setProcessing(true));
    dispatch(setFileName(file.name));

    try {
      // Initialize Gemini service with API key
      geminiService.initialize(apiKey);

      // Read file content
      const fileContent = await geminiService.readFileContent(file);

      // Extract data using Gemini API
      const extractedData = await geminiService.extractResumeData(fileContent, file.name);

      // Update Redux store
      dispatch(setExtractedData(extractedData));
      
      message.success('Resume processed successfully!');
      setFileList([
        {
          uid: file.uid,
          name: file.name,
          status: 'done',
        },
      ]);
    } catch (error) {
      console.error('Error processing resume:', error);
      dispatch(setError(error.message));
      message.error(`Failed to process resume: ${error.message}`);
      setFileList([]);
    }

    return false; // Prevent default upload behavior
  };

  const uploadProps = {
    name: 'file',
    multiple: false,
    fileList,
    accept: '.pdf,.doc,.docx,.txt',
    beforeUpload: handleFileUpload,
    onRemove: () => {
      setFileList([]);
      dispatch(setFileName(null));
    },
    disabled: isProcessing || !apiKey,
  };

  return (
    <div className="mb-6">
      <Dragger {...uploadProps} className="hover:border-primary-500 transition-colors">
        <div className="py-8">
          {isProcessing ? (
            <>
              <div className="flex justify-center mb-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              </div>
              <p className="text-lg font-medium text-gray-700">Processing Resume...</p>
              <p className="text-sm text-gray-500 mt-2">
                AI is extracting information from your resume
              </p>
            </>
          ) : fileName ? (
            <>
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <p className="text-lg font-medium text-gray-700">Resume Uploaded</p>
              <p className="text-sm text-gray-500 mt-2">{fileName}</p>
            </>
          ) : (
            <>
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <FileText className="w-12 h-12 text-primary-500" />
                  <UploadIcon className="w-6 h-6 text-primary-600 absolute -bottom-1 -right-1 bg-white rounded-full" />
                </div>
              </div>
              <p className="text-lg font-medium text-gray-700">
                Click or drag resume to upload
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Supports PDF, DOC, DOCX, and TXT files
              </p>
            </>
          )}
        </div>
      </Dragger>
    </div>
  );
};

export default FileUpload;
