const fetch = require("node-fetch");

const KEY = "AIzaSyBDSKIudnZVVe5QdOJW64A40kHaWVGgwXk";

(async () => {

    const res = await fetch(
        `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${KEY}`,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: "Say hello" }] }]
            })
        });

    const data = await res.json();
    console.log(data);

})();
