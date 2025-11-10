# Ecommerce Frontend

This is the frontend for the ecommerce application.

## Getting Started

1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Start the development server:
    ```bash
    npm run dev
    ```

## Environment Variables

This project uses environment variables to configure the application.

Create a `.env` file in the root of the project and add the following variables:

```
VITE_API_BASE=http://localhost:4000
```

**Note:** The backend server is expected to be running on `http://localhost:4000`. If your backend is running on a different port, update the `VITE_API_BASE` variable accordingly.