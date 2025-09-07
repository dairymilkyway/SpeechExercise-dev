# Azure Speech Service Setup Instructions

## 1. Create Azure Speech Service Resource

1. Go to the [Azure Portal](https://portal.azure.com/)
2. Click "Create a resource"
3. Search for "Speech" and select "Speech Services"
4. Click "Create"
5. Fill in the required information:
   - **Subscription**: Choose your Azure subscription
   - **Resource Group**: Create new or use existing
   - **Region**: Choose a region close to your users (e.g., East US, West Europe)
   - **Name**: Give your resource a unique name
   - **Pricing Tier**: Choose F0 (free tier) for development or S0 for production

## 2. Get Your Credentials

After creating the resource:

1. Go to your Speech Service resource in the Azure Portal
2. Click on "Keys and Endpoint" in the left sidebar
3. Copy one of the keys (KEY 1 or KEY 2)
4. Note the Region/Location

## 3. Configure Environment Variables

1. Open the `.env` file in your frontend folder
2. Replace the placeholder values:

```env
VITE_AZURE_SPEECH_KEY=your_actual_azure_speech_key_here
VITE_AZURE_SPEECH_REGION=your_actual_region_here
```

**Example:**
```env
VITE_AZURE_SPEECH_KEY=1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p
VITE_AZURE_SPEECH_REGION=eastus
```

## 4. Common Regions

- **East US**: `eastus`
- **West US 2**: `westus2`
- **West Europe**: `westeurope`
- **Southeast Asia**: `southeastasia`
- **Australia East**: `australiaeast`

## 5. Run the Application

1. Save your `.env` file with the correct credentials
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open your browser and navigate to the local development URL
4. Test both Speech-to-Text and Text-to-Speech functionality

## 6. Troubleshooting

### Common Issues:

1. **"Azure Speech Service credentials not found"**
   - Check that your `.env` file is in the frontend folder
   - Verify that the environment variable names start with `VITE_`
   - Restart your development server after changing the `.env` file

2. **"Recognition canceled: Error"**
   - Verify your Azure Speech Service key is correct
   - Check that the region matches your Azure resource
   - Ensure your microphone permissions are enabled

3. **Microphone not working**
   - Check browser permissions for microphone access
   - Ensure you're running on HTTPS or localhost (required for microphone access)

4. **Network/CORS errors**
   - The Speech SDK connects directly to Azure services
   - Ensure your network allows connections to Azure endpoints

## 7. Features Available

### Speech-to-Text:
- Single recognition (one-time speech recognition)
- Continuous recognition (ongoing speech recognition)
- Multiple language support
- Real-time transcription display

### Text-to-Speech:
- Multiple voice options
- Language-specific neural voices
- High-quality speech synthesis
- Playback controls

## 8. Next Steps

- Customize the voices and languages as needed
- Add more sophisticated error handling
- Implement speech accuracy scoring
- Add audio file upload for batch processing
- Integrate with your backend for data persistence
