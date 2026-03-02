// TASK 1
        let name = "Chandana Reddy";
        let age = 22;
        let city = "Hyderabad";
        console.log("Task 1");
        console.log("My name is " + name + ".");
        console.log("I am " + age + " years old.");
        console.log("I am from " + city + ".");

        // TASK 2
        let userName = prompt("Enter user name:");
        alert("Welcome " + userName + "!");
        let wantToLearn = confirm("Do you want to learn JavaScript?");
        if (wantToLearn) { console.log("Task 2: Great Choice!"); }
        else { console.log("Task 2: No Problem!"); }

        // TASK 3
        let a = 100;
        let b = "hello";
        let c = true;
        let d;
        let e = null;

        console.log("Task 3");
        console.log("Value: " + a + " | Type: " + typeof a);

        // TASK 4
        let colors = ["Red", "Green", "Blue", "Yellow", "Pink", "Black"];
        console.log("Task 4");
        console.log("First color: " + colors[0]);
        console.log("Last color: " + colors[colors.length - 1]);

        // TASK 5
        let subjects = ["English", "Sanskrit", "Physics", "Maths", "Biology"];
        let userIdx = prompt("Enter an index (0 to 4):");
        console.log("Task 5");
        console.log("Subject: " + subjects[0]);
        console.log("Subject: " + subjects[4]);

        // TASK 6
        let student = { 
            name: "Chandana", 
            age: 23,
            course: "CSE",
            skills: ["JS", "CSS", "HTML"] 
        };
        console.log("Task 6");
        console.log("Student : " + student.name )
        console.log("Skill : " + student.skills[1])
        console.log("course : " + student.course)
        // TASK 7
        let product = { 
            name: "Laptop",
            price: 45000, 
            inStock: true 
        };
        console.log("Task 7");
        console.log("Product: " + product.name)
        console.log("Available: " + (product.inStock ? "Yes" : "No"));

        // TASK 8
        let fruits = {
            tropical: ["mango","pineapple"],
            berries: ["blueberry","strawberry"], 
            citrus: ["lemon","orange"] 
        };
        console.log("Task 8");
        console.log(fruits.berries[0]);
        console.log(fruits.tropical[0]);
        console.log(fruits.citrus[0]);
        console.log("Total Categories: " + Object.keys(fruits).length);