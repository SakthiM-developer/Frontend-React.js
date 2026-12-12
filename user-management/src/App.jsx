import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './login.jsx';
import Dashboard from './components/Dashboard.jsx';
import AddMember from './components/AddMember.jsx';
import Layout from './components/Layout';
import Home from './components/Home.jsx';
import ProjectList from './components/ProjectDashboard.jsx';
import AddProject from './components/AddProject.jsx';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="home" element={<Home />} />
                <Route path="/app" element={<Layout />}>

                    <Route path="dashboard" element={<Dashboard />} />

                    <Route path="addmember" element={<AddMember />} />

                    <Route path='projects' element={<ProjectList />} />

                    <Route path='addProject' element={<AddProject />} />
                    

                </Route>

                
            </Routes>
        </BrowserRouter>
    );
}

export default App;