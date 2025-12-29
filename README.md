# VIU HLS Proxy

A Node.js Express server that acts as a proxy for HLS (HTTP Live Streaming) content from VIU streaming platform.

## Overview

This project provides a simple HTTP proxy server that allows you to stream HLS content with proper headers and CORS support. It includes a built-in HTML5 video player interface for playing HLS streams.

## Features

- Express.js web server
- CORS support for cross-origin requests
- HLS stream proxying with proper headers
- Built-in HTML5 video player with HLS.js
- Static file serving
- Node.js ES modules support

## Project Structure

```
testviu/
├── package.json         # Project configuration and dependencies
├── server.js           # Main server file with proxy endpoint
├── public/
│   └── index.html      # Frontend with video player
└── README.md          # This file
```

## Requirements

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Clone or download this project
2. Navigate to the project directory:
   ```bash
   cd testviu
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Dependencies

- **express** (^4.19.2) - Web framework for Node.js
- **node-fetch** (^3.3.2) - Fetch API for Node.js
- **cors** (^2.8.5) - Cross-Origin Resource Sharing middleware

## Usage

### Starting the Server

Run the following command:
```bash
npm start
```

Or directly with Node.js:
```bash
node server.js
```

The server will start on `http://localhost:3000`

### Accessing the Application

1. Open your browser and navigate to `http://localhost:3000`
2. The video player will automatically load and play the configured HLS stream

## API Endpoints

### GET /proxy

Proxies HLS stream requests with proper headers.

**Query Parameters:**
- `url` (required) - The URL of the HLS stream to proxy

**Example:**
```
http://localhost:3000/proxy?url=https://example.com/stream.m3u8
```

**Headers sent with proxy request:**
- User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)
- Referer: https://www.viu.com
- Origin: https://www.viu.com

**Response:**
- Content-Type: Matches the original response or defaults to `application/vnd.apple.mpegurl`
- Body: Streamed content from the target URL

## Server Configuration

The server is configured to:
- Listen on port 3000
- Serve static files from the `public` directory
- Enable CORS for all origins
- Handle HLS proxy requests with appropriate headers

## Frontend

The `public/index.html` file contains:
- HTML5 video element
- HLS.js integration for streaming support
- Automatic stream loading and playback
- Responsive video player with controls

## How It Works

1. The user accesses the application at `http://localhost:3000`
2. The frontend loads `index.html` with the HLS.js player
3. The player makes a request to `/proxy` endpoint with the target stream URL
4. The server fetches the stream from the original URL with appropriate headers
5. The server streams the content back to the player
6. HLS.js processes the stream and plays it in the video element

## Troubleshooting

### Server won't start
- Check if port 3000 is already in use
- Ensure Node.js is properly installed
- Run `npm install` to ensure all dependencies are installed

### Video won't play
- Verify the stream URL is accessible
- Check browser console for errors
- Ensure CORS headers are properly set
- Verify HLS.js is loaded correctly

### Proxy errors
- Check that the target URL is valid and accessible
- Verify network connectivity
- Check server logs for detailed error messages

## Technical Notes

- The project uses ES modules (`"type": "module"` in package.json)
- CORS is enabled to allow requests from different origins
- The proxy adds specific headers to mimic a browser request to VIU
- Content-Type header is dynamically set based on the original response

## Security Considerations

- The proxy accepts any URL parameter, so use caution in production
- Consider implementing URL validation or whitelist
- Implement rate limiting for production use
- Add authentication if needed
- Validate and sanitize user inputs

## License

This project is for educational purposes.

## Support

For issues or questions, check the console output for error messages and verify:
1. All dependencies are installed
2. The server is running on port 3000
3. The stream URL is valid and accessible
4. Your browser supports HLS streaming
