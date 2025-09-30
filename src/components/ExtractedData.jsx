import { Card, Input, Button, Empty, Tag } from 'antd';
import { User, Mail, Phone, Edit3, Trash2, Clock } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { updateField, clearData } from '../store/resumeSlice';

const ExtractedData = () => {
  const dispatch = useDispatch();
  const { extractedData, lastUpdated, fileName } = useSelector((state) => state.resume);

  const hasData = extractedData.name || extractedData.email || extractedData.phone;

  const handleFieldChange = (field, value) => {
    dispatch(updateField({ field, value }));
  };

  const handleClear = () => {
    dispatch(clearData());
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!hasData) {
    return (
      <Card className="shadow-sm">
        <Empty
          description={
            <span className="text-gray-500">
              Upload a resume to extract information
            </span>
          }
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      </Card>
    );
  }

  return (
    <Card 
      className="shadow-sm"
      title={
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Edit3 className="w-5 h-5 text-primary-600" />
            <span className="text-lg font-semibold">Extracted Information</span>
          </div>
          <Button 
            danger 
            size="small" 
            onClick={handleClear}
            icon={<Trash2 className="w-4 h-4" />}
          >
            Clear
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* File Info */}
        {fileName && (
          <div className="flex items-center gap-2 pb-4 border-b border-gray-200">
            <Tag color="blue" className="text-sm">
              {fileName}
            </Tag>
            {lastUpdated && (
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Clock className="w-3 h-3" />
                <span>{formatDate(lastUpdated)}</span>
              </div>
            )}
          </div>
        )}

        {/* Name Field */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <User className="w-4 h-4 text-primary-600" />
            Full Name
          </label>
          <Input
            size="large"
            placeholder="Enter full name"
            value={extractedData.name}
            onChange={(e) => handleFieldChange('name', e.target.value)}
            className="hover:border-primary-400 focus:border-primary-500"
          />
        </div>

        {/* Email Field */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <Mail className="w-4 h-4 text-primary-600" />
            Email Address
          </label>
          <Input
            size="large"
            type="email"
            placeholder="Enter email address"
            value={extractedData.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            className="hover:border-primary-400 focus:border-primary-500"
          />
        </div>

        {/* Phone Field */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <Phone className="w-4 h-4 text-primary-600" />
            Phone Number
          </label>
          <Input
            size="large"
            placeholder="Enter phone number"
            value={extractedData.phone}
            onChange={(e) => handleFieldChange('phone', e.target.value)}
            className="hover:border-primary-400 focus:border-primary-500"
          />
        </div>

        {/* Data Summary */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <h4 className="text-sm font-semibold text-gray-700 mb-3">Summary</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Fields Extracted:</span>
              <span className="font-medium text-gray-800">
                {[extractedData.name, extractedData.email, extractedData.phone].filter(Boolean).length} / 3
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <Tag color="success">Ready</Tag>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ExtractedData;
