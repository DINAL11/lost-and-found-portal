import React from 'react';

function LayoutDefault({ children }: { children: React.ReactNode }) {
    return (
        <div>
            {children} {/* Remove ResponsiveAppBar */}
        </div>
    );
}

export default LayoutDefault;