const typeConsole = (type = "log") => {
    const message = `Đây là type: ${type}`;
    if (["log", "warn", "error"].includes(type)) {
        console[type](message);
    } else {
        console.log(`Type không hợp lệ. Dùng mặc định 'log': ${message}`);
    }
};

typeConsole("log");   
typeConsole("warn");   
typeConsole("error");  
typeConsole();        