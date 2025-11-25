# Divyansh Bhatt - Personal Portfolio Website

A modern, fully responsive personal portfolio website built with HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB Atlas.

## 🚀 Features

- **Fully Responsive Design** - Works seamlessly on all devices
- **Modern UI/UX** - Beautiful gradients and smooth animations
- **Dark/Light Mode** - Toggle between themes
- **Smooth Scrolling Navigation** - Active section highlighting
- **Contact Form** - Saves submissions to MongoDB Atlas
- **Animated Skills Section** - Progress bars with animations
- **Scroll to Top Button** - Easy navigation
- **AOS Animations** - Animate on scroll effects

## 📋 Sections

1. **Home** - Hero section with introduction and call-to-action buttons
2. **About** - Personal introduction, skills, and education timeline
3. **Projects** - Showcase of 3-4 projects with tech stacks
4. **Skills** - Animated skill bars with percentages
5. **Contact** - Contact form with MongoDB integration

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3 (Custom Properties, Flexbox, Grid)
- JavaScript (ES6+)
- AOS (Animate On Scroll) Library
- Font Awesome Icons
- Google Fonts (Poppins)

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd divyansh-bhatt-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   MONGODB_URI=mongodb+srv://divyanshbhatt7458_db_user:YOUR_PASSWORD@cluster0.avqafel.mongodb.net/?appName=Cluster0
   ```
   
   Replace `YOUR_PASSWORD` with your actual MongoDB Atlas password.

4. **Start the development server**
   ```bash
   npm run dev
   ```
   
   Or for production:
   ```bash
   npm start
   ```

5. **Open your browser**
   ```
   http://localhost:3000
   ```

## 🌐 Deployment on Render

### Step 1: Prepare Your Project

1. **Update MongoDB Connection**
   - Ensure your MongoDB Atlas connection string is correct
   - Make sure your IP address is whitelisted in MongoDB Atlas (or use 0.0.0.0/0 for Render)

2. **Update package.json**
   - Ensure `"start": "node server.js"` is in the scripts section

3. **Commit and Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

### Step 2: Deploy on Render

1. **Create a Render Account**
   - Go to [render.com](https://render.com)
   - Sign up for a free account

2. **Create a New Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the repository containing your portfolio

3. **Configure the Service**
   - **Name**: `divyansh-bhatt-portfolio` (or your preferred name)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

4. **Add Environment Variables**
   - Click on "Environment" tab
   - Add the following variables:
     ```
     PORT=3000
     MONGODB_URI=mongodb+srv://divyanshbhatt7458_db_user:YOUR_PASSWORD@cluster0.avqafel.mongodb.net/?appName=Cluster0
     ```
   - Replace `YOUR_PASSWORD` with your actual MongoDB password

5. **Deploy**
   - Click "Create Web Service"
   - Render will automatically build and deploy your application
   - Wait for the deployment to complete (usually 2-3 minutes)

6. **Get Your Live URL**
   - Once deployed, you'll get a URL like: `https://divyansh-bhatt-portfolio.onrender.com`
   - Your site is now live! 🎉

### Step 3: MongoDB Atlas Configuration

1. **Whitelist IP Address**
   - Go to MongoDB Atlas Dashboard
   - Navigate to "Network Access"
   - Click "Add IP Address"
   - For Render, you can add `0.0.0.0/0` to allow all IPs (or add Render's specific IPs)

2. **Database User**
   - Ensure your database user has read/write permissions
   - The connection string should match your `.env` file

3. **Database Name**
   - Your contacts will be saved in a database (default: the one specified in connection string)
   - The collection will be named `contacts` (automatically created by Mongoose)

## 📁 Project Structure

```
divyansh-bhatt-portfolio/
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── index.html
├── server.js
├── package.json
├── .env
├── .gitignore
└── README.md
```

## 🎨 Customization

### Update Personal Information
- Edit `public/index.html` to update your name, bio, and social links
- Replace placeholder images with your actual photos
- Update project details in the Projects section

### Change Colors
- Modify CSS variables in `public/css/style.css`:
  ```css
  :root {
      --primary-color: #05063cff;
      --secondary-color: #8b5cf6;
      /* ... */
  }
  ```

### Add Your Resume
- Place your resume PDF in the `public` folder
- Update the download link in `public/js/script.js`:
  ```javascript
  window.open('/resume.pdf', '_blank');
  ```

## 🔧 API Endpoints

### POST /contact
Submit contact form data.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'm interested in working with you!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully!"
}
```

## 📝 Environment Variables

- `PORT` - Server port (default: 3000)
- `MONGODB_URI` - MongoDB Atlas connection string

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Verify your connection string is correct
- Check if your IP is whitelisted in MongoDB Atlas
- Ensure your database user has proper permissions

### Deployment Issues
- Check Render logs for error messages
- Verify all environment variables are set correctly
- Ensure `package.json` has the correct start script

### Contact Form Not Working
- Check browser console for errors
- Verify the `/contact` endpoint is accessible
- Check MongoDB connection and collection creation

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Divyansh Bhatt**
- Frontend Developer | BCA Student
- Shri Ramswaroop Memorial University

## 🙏 Acknowledgments

- [AOS Library](https://michalsnik.github.io/aos/) for scroll animations
- [Font Awesome](https://fontawesome.com/) for icons
- [Google Fonts](https://fonts.google.com/) for typography

---

**Built with ❤ using Node.js & MongoDB Atlas**

