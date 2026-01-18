import React from 'react';

const Message = ({ variant, children }) => {
    return (
        <div className={`p-4 rounded mb-4 text-sm font-medium ${variant === 'danger' ? 'bg-red-900/50 text-red-200 border border-red-800' :
                variant === 'success' ? 'bg-green-900/50 text-green-200 border border-green-800' :
                    'bg-blue-900/50 text-blue-200 border border-blue-800'
            }`}>
            {children}
        </div>
    );
};

Message.defaultProps = {
    variant: 'info',
};

export default Message;
