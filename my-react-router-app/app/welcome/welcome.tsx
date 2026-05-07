import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";

export function Welcome() {
  return (
    <main className="m-15 ">

     <div className="flex  items-center gap-x-4 rounded-xl bg-white p-5 w-250 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
 
        <div>
            <div className="text-xl font-medium text-black dark:text-white">Painel do Aluno</div>
            <p className="text-gray-500 dark:text-gray-400">Acompanhe suas tarefas , matérias e progresso da semana <button className=" bg-blue-700 text-white rounded-full w-25 m-5">Nova tarefa</button> </p>
            
            </div>
      </div>
      

    <div className="flex  items-center gap-x-4 rounded-xl bg-white p-5 w-250 border-l-blue-700 shadow-lg  border-l-4 outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
 
        <div>
            <div className="text-xl font-medium text-black dark:text-white">
              <p className="text-gray-500 dark:text-gray-400">Tarefas</p>12</div>
              <p className="text-blue-700">4 para hoje </p>
            </div>
            
      </div>


      

       <div className="flex items-center gap-x-4 rounded-xl bg-white p-5 w-250 border-l-4 border-l-green-700 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
 
        <div>
            <div className="text-xl font-medium text-black dark:text-white">
              <p className="text-gray-500 dark:text-gray-400">Concluidas</p>8</div>
              <p className="text-green-700">Bom desempenho</p>
            </div>
            
      </div>

      <div className="flex  items-center gap-x-4 rounded-xl bg-white p-5 w-250 border-l-4 border-l-red-700 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
 
        <div>
            <div className="text-xl font-medium text-black dark:text-white">
              <p className="text-gray-500 dark:text-gray-400">Pendentes</p>4</div>
              <p className="text-red-700">Atenção Necessária</p>
            </div>
      </div> 

      <div>
         
         <div className="flex  items-center gap-x-4 rounded-xl bg-blue-900 p-5 w-250 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
 
        <div>
            <div className="text-xl font-medium text-white">Progresso Semanal </div>
            <p className="text-white">Você completu boa parte das atividades planejadas para esta semana.</p> 
            <button className=" bg-white text-black rounded-full w-150 m-5">Nova tarefa</button>
            
            </div>
      </div>
      
      </div>
    





    </main>
  );
}

