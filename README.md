# DineDiscount PWA

This is a demo Progressive Web App (PWA) for a restaurant subscription service.

## AWS S3 Hosting Instructions (Mock)

To host this PWA on AWS S3 as a static website:

1.  **Create an S3 Bucket:**
    *   Go to AWS Console > S3.
    *   Click "Create bucket".
    *   Name: `dinediscount-demo` (must be unique).
    *   Uncheck "Block all public access" (acknowledge the warning).

2.  **Enable Static Website Hosting:**
    *   Go to the "Properties" tab of your bucket.
    *   Scroll to "Static website hosting" and click "Edit".
    *   Select "Enable".
    *   Index document: `index.html`.
    *   Error document: `index.html` (Important for React Router).

3.  **Add Bucket Policy:**
    *   Go to the "Permissions" tab.
    *   Click "Edit" on Bucket policy.
    *   Paste the following (replace `YOUR_BUCKET_NAME`):
    ```json
    {
        "Version": "2012-10-17",
        "Statement": [
            {
                "Sid": "PublicReadGetObject",
                "Effect": "Allow",
                "Principal": "*",
                "Action": "s3:GetObject",
                "Resource": "arn:aws:s3:::YOUR_BUCKET_NAME/*"
            }
        ]
    }
    ```

4.  **Upload Files:**
    *   Upload all project files (`index.html`, `manifest.json`, `service-worker.js`, etc.) to the root of the bucket.
    *   Ensure strict MIME types for JS/CSS files if setting metadata manually (usually auto-detected).

5.  **Access:**
    *   Use the "Bucket website endpoint" found in the Properties tab to view your PWA.

## PWA Features
*   **Installable:** Can be installed on iOS (Safari > Share > Add to Home Screen) and Android.
*   **Offline Support:** Basic caching via service worker.
*   **Responsive:** Optimized for mobile and desktop.
