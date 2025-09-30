import { useState } from 'react';
import { Upload, message, Button } from 'antd';
import { FileText, Upload as UploadIcon, CheckCircle, AlertCircle } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { setProfile } from '../../store/candidateSlice';
import geminiService from '../../services/geminiService';

const { Dragger } = Upload;

const ResumeUpload = ({ onComplete, apiKey }) => {
  const [uploading, setUploading] = useState(false);
  const [extractedData, setExtractedData] = useState(null);
  const [fileName, setFileName] = useState(null);
  const dispatch = useDispatch();

  const handleFileUpload = async (file) => {
    setUploading(true);
    setFileName(file.name);

    try {
      geminiService.initialize(apiKey);
      const fileContent = await geminiService.readFileContent(file);
      const data = await geminiService.extractResumeData(fileContent, file.name);

      setExtractedData(data);
      dispatch(setProfile({
        ...data,
        resumeFileName: file.name,
        id: Date.now().toString()
      }));

      message.success('Resume processed successfully!');
    } catch (error) {
      console.error('Error processing resume:', error);
      message.error(`Failed to process resume: ${error.message}`);
      setFileName(null);
    } finally {
      setUploading(false);
    }

    return false;
  };

  const handleContinue = () => {
    if (!extractedData) {
      message.error('Please upload a resume first');
      return;
    }

    const missingFields = [];
    if (!extractedData.name) missingFields.push('name');
    if (!extractedData.email) missingFields.push('email');
    if (!extractedData.phone) missingFields.push('phone');

    if (missingFields.length > 0) {
      message.warning(`Please fill in missing fields: ${missingFields.join(', ')}`);
      return;
    }

    onComplete();
  };

  const uploadProps = {
    name: 'file',
    multiple: false,
    accept: '.pdf,.doc,.docx,.txt',
    beforeUpload: handleFileUpload,
    showUploadList: false,
    disabled: uploading,
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Dragger {...uploadProps} className="hover:border-primary-500 transition-colors">
          <div className="py-8">
            {uploading ? (
              <>
                <div className="flex justify-center mb-4">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                </div>
                <p className="text-lg font-medium text-gray-700">Processing Resume...</p>
                <p className="text-sm text-gray-500 mt-2">
                  AI is extracting your information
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

      {extractedData && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-500" />
            Extracted Information
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name {!extractedData.name && <span className="text-red-500">*</span>}
              </label>
              <input
                type="text"
                value={extractedData.name}
                onChange={(e) => {
                  const updated = { ...extractedData, name: e.target.value };
                  setExtractedData(updated);
                  dispatch(setProfile(updated));
                }}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  !extractedData.name ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Enter your full name"
              />
              {!extractedData.name && (
                <div className="flex items-center gap-1 mt-1">
                  <AlertCircle className="w-3 h-3 text-red-500" />
                  <span className="text-xs text-red-500">This field is required</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address {!extractedData.email && <span className="text-red-500">*</span>}
              </label>
              <input
                type="email"
                value={extractedData.email}
                onChange={(e) => {
                  const updated = { ...extractedData, email: e.target.value };
                  setExtractedData(updated);
                  dispatch(setProfile(updated));
                }}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  !extractedData.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Enter your email"
              />
              {!extractedData.email && (
                <div className="flex items-center gap-1 mt-1">
                  <AlertCircle className="w-3 h-3 text-red-500" />
                  <span className="text-xs text-red-500">This field is required</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number {!extractedData.phone && <span className="text-red-500">*</span>}
              </label>
              <input
                type="tel"
                value={extractedData.phone}
                onChange={(e) => {
                  const updated = { ...extractedData, phone: e.target.value };
                  setExtractedData(updated);
                  dispatch(setProfile(updated));
                }}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  !extractedData.phone ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Enter your phone number"
              />
              {!extractedData.phone && (
                <div className="flex items-center gap-1 mt-1">
                  <AlertCircle className="w-3 h-3 text-red-500" />
                  <span className="text-xs text-red-500">This field is required</span>
                </div>
              )}
            </div>
          </div>

          <Button
            type="primary"
            size="large"
            onClick={handleContinue}
            className="w-full mt-6"
            disabled={!extractedData.name || !extractedData.email || !extractedData.phone}
          >
            Continue to Interview
          </Button>
        </div>
      )}
    </div>
  );
};

export default ResumeUpload;
