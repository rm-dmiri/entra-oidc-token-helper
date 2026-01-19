# Entra OIDC Token Exchange Helper

A local web application designed to help developers test and debug OIDC Token Exchange with Microsoft Entra ID (formerly Azure AD). This tool provides an intuitive UI for configuring parameters and includes a CORS proxy to facilitate testing without browser restrictions.

## 🎯 Features

- **Interactive UI**: Configure Tenant ID, Client ID, Client Secret, Scopes, and other OIDC parameters through a user-friendly interface
- **CORS Proxy**: Built-in Node.js server proxies requests to Azure AD token endpoints, bypassing CORS restrictions
- **FMI Path Generation**: Automatically generate and validate Federated Managed Identity (FMI) paths
- **Token Exchange Testing**: Execute token exchange requests and view responses in real-time
- **Azure CLI Command Generation**: Generate ready-to-use `az login` commands with federated tokens
- **Multi-Cloud Support**: Supports both Azure Public Cloud and Azure China Cloud environments

## 📋 Prerequisites

- Node.js (v14.0.0 or higher)

## 🚀 Quick Start

1. Clone this repository:
   ```bash
   git clone https://github.com/rm-dmiri/entra-oidc-token-helper.git
   cd entra-oidc-token-helper
   ```

2. Start the server:
   ```bash
   npm start
   # or
   node oidc-server.js
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:3003
   ```

## 📁 Project Structure

- `oidc-server.js` - Node.js HTTP server that acts as a CORS proxy for token requests
- `oidc-generator.html` - Frontend interface for configuring OIDC parameters and initiating exchanges
- `README.md` - Project documentation
- `package.json` - Node.js project configuration

## 🔒 Security Notice

**IMPORTANT**: This tool is intended for **local development and testing only**. 

- Never expose this server to the internet
- Never commit actual credentials to version control
- The tool is designed to run locally on `localhost:3003`
- All sensitive data (Client Secrets, Tokens) remain on your local machine

## 💡 Usage

1. **Configure Environment**: Select Azure Public Cloud or Azure China Cloud
2. **Enter Credentials**: Provide your Tenant ID, Client ID, and Client Secret
3. **Set FMI Path**: Enter Host ID and Service Endpoint ID (auto-generates FMI path)
4. **Define Scopes**: Specify the required scopes for your token
5. **Execute Exchange**: Click "Execute Exchange Request" to test the token exchange
6. **View Results**: Review the response and copy tokens or CLI commands as needed

## 🛠️ Configuration

The server runs on port `3003` by default. To change the port, modify the `PORT` constant in `oidc-server.js`:

```javascript
const PORT = 3003; // Change to your preferred port
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Disclaimer

This is a development tool for testing purposes. Use at your own risk. Always follow your organization's security policies when handling credentials and tokens.
