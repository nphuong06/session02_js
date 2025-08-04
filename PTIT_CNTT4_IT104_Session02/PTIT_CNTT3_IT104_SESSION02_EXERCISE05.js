const phoneBooks = [];

const addContact = (name, phone, email) => {
    const contact = { name, phone, email };
    phoneBooks.push(contact);
};

const displayContact = () => {
    console.log("=== Danh bạ liên hệ ===");
    for (const { name, phone, email } of phoneBooks) {
        console.log(`Tên: ${name} | SĐT: ${phone} | Email: ${email}`);
    }
};

addContact("Nguyễn Văn A", "0123456789", "a@example.com");
addContact("Trần Thị B", "0987654321", "b@example.com");

displayContact();
