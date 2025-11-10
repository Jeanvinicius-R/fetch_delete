export default function App() {
  const deleteUser = async () => {
    try {
      const response = await fetch("http://localhost:3000/user/4720", {
        method: "DELETE",
      });

      if (response.status !== 404) {
        console.log("!! Usuário removido com sucesso!!");
      } else {
        console.log("ID do usuário inexistente");
      }
    } catch (error) {
      console.error("Erro ao remover usuário", error);
    }
  };

  return <button onClick= {deleteUser}>Deletar Usuário</button>
}
