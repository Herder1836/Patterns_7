function AdminPage({ users, setUsers, addLog }) {
    function toggleBlock(id) {
        setUsers((prev) =>
            prev.map((user) =>
                user.id === id ? { ...user, blocked: !user.blocked } : user
            )
        );

        const user = users.find((item) => item.id === id);
        addLog(`ADMIN змінив статус користувача "${user.name}"`);
    }

    return (
        <div className="card admin">
            <h2>Сторінка ADMIN</h2>

            <p>Адміністратор може переглядати користувачів та блокувати їх.</p>

            <table>
                <thead>
                <tr>
                    <th>Ім'я</th>
                    <th>Роль</th>
                    <th>Статус</th>
                    <th>Дія</th>
                </tr>
                </thead>

                <tbody>
                {users.map((user) => (
                    <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.role}</td>
                        <td>{user.blocked ? "Заблокований" : "Активний"}</td>
                        <td>
                            <button onClick={() => toggleBlock(user.id)}>
                                {user.blocked ? "Розблокувати" : "Заблокувати"}
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default AdminPage;