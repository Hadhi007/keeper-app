function Greetings() {
    let greeting;
    let style = { color: "" };

    const hour = new Date().getHours();

    if (hour >= 0 && hour < 12) {
        greeting = 'Good Morning';
    } else if (hour >= 12 && hour < 18) {
        greeting = 'Good Afternoon';
        style.color = "green";
    } else {
        greeting = 'Good Evening';
        style.color = "blue";
    }
    return <h1 style={style}>{greeting}</h1>
}

export default Greetings;