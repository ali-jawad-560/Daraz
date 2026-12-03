import Header from "../components/Header.jsx";
import Footer from '../components/Footer.jsx';

function About() {
    return (
        <>
            <Header></Header>
            <div className="container" style={{ marginTop: "50px" }}>
                <h1>About Us</h1>
                <p>
                    Welcome to Daraz, your ultimate online shopping destination across South Asia! We are the leading e-commerce marketplace in Pakistan, Bangladesh, Sri Lanka, and Nepal, committed to bringing you millions of products right to your fingertips. Whether you're looking for the latest fashion, cutting-edge electronics, essential groceries, or unique items for your home, Daraz has it all. Our goal is to make shopping easy, reliable, and fun by empowering over 550,000 sellers—from big brands to small local businesses—to offer you an unmatched selection at the best prices. With the seamless Daraz app, you get a personalized shopping experience, allowing you to browse, compare, and check out quickly with secure payment options like the Daraz Wallet and our dedicated logistics network, Daraz Express. Shop with confidence and enjoy the convenience of finding everything you want in one place, because at Daraz, we help you shop smart and live better.
                </p>
            </div>
            <Footer></Footer>
        </>
    )
}

export default About;