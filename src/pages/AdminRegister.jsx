import { useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { collection, doc, setDoc, getDoc } from 'firebase/firestore';

const AdminRegister = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target[0].value;
    const userId = e.target[1].value;
    const password = e.target[2].value;
    const confirmPassword = e.target[3].value;

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      // Check if User ID already exists
      const userRef = doc(db, 'admins', userId);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        alert("This User ID is already taken. Please choose another one.");
        return;
      }

      // Save New Admin to Firestore
      await setDoc(userRef, {
        name,
        userId,
        password, // In a real app, we would hash this
        createdAt: new Date().toISOString()
      });

      alert("Admin Registered Successfully!");
      navigate('/admin/login');
    } catch (error) {
      console.error("Error during registration:", error);
      alert("Registration failed. Please try again.");
    }
  };

  return (
    <section className="fade-in hero">
      <div className="glass-card" style={{ width: '450px' }}>
        <h2 style={{ marginBottom: '2rem', textDecoration: 'underline' }}>Admin Registration</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" required placeholder="Enter your name" />
          </div>
          <div className="form-group">
            <label>User ID (Custom ID)</label>
            <input type="text" required placeholder="Enter User ID" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" required placeholder="Enter password" />
          </div>
          <div className="form-group">
            <label>Re-Enter Password</label>
            <input type="password" required placeholder="Confirm password" />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Register</button>
        </form>
      </div>
    </section>
  );
};

export default AdminRegister;
