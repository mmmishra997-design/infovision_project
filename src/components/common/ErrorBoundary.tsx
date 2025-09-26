import React from 'react';
import { Box, Typography, Button } from '@mui/material';


class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
state = { hasError: false };


static getDerivedStateFromError() { return { hasError: true }; }
componentDidCatch(error: any) { console.error('ErrorBoundary', error); }


render() {
if (this.state.hasError) {
return (
<Box sx={{ p: 4 }}>
<Typography variant="h5">Something went wrong.</Typography>
<Button variant="contained" onClick={() => this.setState({ hasError: false })}>Try again</Button>
</Box>
);
}
return this.props.children;
}
}


export default ErrorBoundary;