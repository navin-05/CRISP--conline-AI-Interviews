// Generate unique room codes with role prefix
export const generateRoomCode = () => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return code;
};

// Generate interviewer code (prefix: INT-)
export const generateInterviewerCode = () => {
  return 'INT-' + generateRoomCode();
};

// Generate candidate code (prefix: CAN-)
export const generateCandidateCode = () => {
  return 'CAN-' + generateRoomCode();
};

// Validate room code format
export const isValidRoomCode = (code) => {
  return /^(INT|CAN)-[A-Z0-9]{6}$/.test(code);
};

// Determine role from room code based on prefix
export const getRoleFromCode = (code) => {
  if (code.startsWith('INT-')) {
    return 'interviewer';
  } else if (code.startsWith('CAN-')) {
    return 'candidate';
  }
  return null; // Invalid code
};

// Extract base room ID from code (remove prefix)
export const getRoomIdFromCode = (code) => {
  return code.replace(/^(INT|CAN)-/, '');
};
