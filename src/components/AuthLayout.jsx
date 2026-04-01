// components/AuthLayout.jsx
import 'bootstrap/dist/css/bootstrap.min.css'
import Navbar from "./Navbar"

export default function AuthLayout({ title, children }) {
    return (
        <div className="vh-100 d-flex flex-column">
            <Navbar title={title} showBackButton={true} />
            <div className="flex-grow-1 d-flex justify-content-center align-items-center"
                style={{ backgroundColor: 'white' }}>
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-12 col-sm-10 col-md-8 col-lg-6">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}