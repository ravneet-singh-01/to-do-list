 let Todo = JSON.parse(localStorage.getItem('Todo')) || [];
        
        renderlist();
        function renderlist() {
            let todoListHTML = '';

            Todo.forEach(function(todo, i){
                const html = `
                <div>${Todo[i].name}</div>
                <div>${Todo[i].dueDate}</div>
                <button class="button-red" onclick="
                    Todo.splice(${i}, 1);
                    localStorage.setItem('Todo', JSON.stringify(Todo));
                    renderlist();
                ">delete</button> 
                `;
                todoListHTML += html;
            });
            // for (let i = 0; i < Todo.length; i++) {
            //     const html = `
            //     <div>${Todo[i].name}</div>
            //     <div>${Todo[i].dueDate}</div>
            //     <button onclick="
            //         Todo.splice(${i}, 1);
            //         localStorage.setItem('Todo', JSON.stringify(Todo));
            //         renderlist();
            //     ">delete</button> 
            //     `;
            //     todoListHTML += html;
            // }
            document.querySelector('.js-todo-list')
                .innerHTML = todoListHTML;

        }

        function addToList() {
            let name = document.querySelector('.js-input-val').value;
            let dueDate = document.querySelector('.js-input-date-val').value;
            Todo.push({
                name,
                dueDate
            });

            localStorage.setItem('Todo', JSON.stringify(Todo));

            document.querySelector('.js-input-val').value = '';
            document.querySelector('.js-input-date-val').value = '';

            renderlist();
        }