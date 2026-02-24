function Navbar() {
    return (
        <nav style={styles.nav}>
            <h3>AMIT.</h3>
            <div style={styles.links}>
                <a href="#work">Work</a>
                <a href="#contact">Contact</a>
            </div>
        </nav>
    );
}

const styles = {
    nav: {
        position: "fixed",
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        padding: "30px 10%",
        background: "transparent",
        zIndex: 1000
    },
    links: {
        display: "flex",
        gap: "40px"
    }
};

export default Navbar;