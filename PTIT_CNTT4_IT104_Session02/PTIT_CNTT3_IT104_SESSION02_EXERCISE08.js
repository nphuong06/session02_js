const displayUserInfo = (user) => {
    const {
        name,
        age,
        location: { city, country },
        contact: {
            email = "unknown",
            phone = "unknown"
        } = {},
        job: {
            title = "unknown",
            company = "unknown"
        } = {}
    } = user;

    return `${name} is ${age} years old, lives in ${city}, ${country}, works as ${title} at ${company}, and can be contacted via ${email} or ${phone}.`;
};

const user1 = {
    name: "Anna",
    age: 30,
    location: { city: "Da Nang", country: "Vietnam" }
};
console.log(displayUserInfo(user1));

const user2 = {
    name: "John",
    age: 25,
    location: { city: "Hanoi", country: "Vietnam" },
    contact: {
        email: "john@example.com",
        phone: "0123456789"
    },
    job: {
        title: "Developer",
        company: "Tech Corp"
    }
};
console.log(displayUserInfo(user2));
  