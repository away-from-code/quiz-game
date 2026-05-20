# Build Instructions

## Prerequisites
- **Node.js**: v18+ 
- **Build Tool**: Vite 6.3.5
- **Package Manager**: npm

## Build Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Build for Production
```bash
npm run build
```

### 3. Verify Build Success
- **Expected Output**: `✓ built in ~2s`
- **Build Artifacts**: `dist/index.html`, `dist/assets/index-*.js`
- **Note**: Phaser 라이브러리로 인해 chunk size 경고 발생 (정상)

### 4. Run Development Server
```bash
npm run dev
```
브라우저에서 `http://localhost:5173` 접속

### 5. Preview Production Build
```bash
npm run preview
```

## Troubleshooting

### Build Fails with Module Errors
- **Cause**: node_modules 미설치
- **Solution**: `rm -rf node_modules && npm install`
