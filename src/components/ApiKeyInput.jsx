import { useState, useEffect } from 'react';
import { Input, Button, Alert, Card } from 'antd';
import { Key, Save, Eye, EyeOff } from 'lucide-react';

const ApiKeyInput = ({ onApiKeySet }) => {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [isSet, setIsSet] = useState(false);

  useEffect(() => {
    // Check if API key is already set in localStorage or env
    const storedKey = localStorage.getItem('gemini_api_key');
    const envKey = import.meta.env.VITE_GEMINI_API_KEY;
    
    if (storedKey) {
      setApiKey(storedKey);
      setIsSet(true);
      onApiKeySet(storedKey);
    } else if (envKey) {
      setApiKey(envKey);
      setIsSet(true);
      onApiKeySet(envKey);
    }
  }, [onApiKeySet]);

  const handleSave = () => {
    if (apiKey.trim()) {
      localStorage.setItem('gemini_api_key', apiKey.trim());
      setIsSet(true);
      onApiKeySet(apiKey.trim());
    }
  };

  const handleReset = () => {
    localStorage.removeItem('gemini_api_key');
    setApiKey('');
    setIsSet(false);
    onApiKeySet(null);
  };

  return (
    <Card className="mb-6 shadow-sm">
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Key className="w-5 h-5 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-800">Gemini API Configuration</h3>
        </div>

        {!isSet ? (
          <>
            <Alert
              message="API Key Required"
              description={
                <span>
                  Get your free API key from{' '}
                  <a 
                    href="https://makersuite.google.com/app/apikey" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 underline"
                  >
                    Google AI Studio
                  </a>
                </span>
              }
              type="info"
              showIcon
              className="mb-4"
            />
            
            <div className="flex gap-2">
              <Input.Password
                size="large"
                placeholder="Enter your Gemini API key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                onPressEnter={handleSave}
                prefix={<Key className="w-4 h-4 text-gray-400" />}
                iconRender={(visible) => 
                  visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />
                }
              />
              <Button 
                type="primary" 
                size="large"
                onClick={handleSave}
                disabled={!apiKey.trim()}
                icon={<Save className="w-4 h-4" />}
              >
                Save
              </Button>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-between bg-green-50 p-4 rounded-lg border border-green-200">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-700 font-medium">API Key Configured</span>
            </div>
            <Button 
              size="small"
              onClick={handleReset}
              danger
            >
              Reset
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ApiKeyInput;
