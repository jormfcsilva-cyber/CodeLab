import { Routes, Route } from "react-router-dom";
import MenuNavegacao from "./components/MenuNavegacao";
import Inicio from "./pages/Inicio";
import Programacao from "./pages/Programacao";
import POO from "./pages/POO";
import BasesDados from "./pages/BasesDados";
import LigacaoBD from "./pages/LigacaoBD";
import Desafios from "./pages/Desafios";
import LaboratorioPAP from "./pages/LaboratorioPAP";
import Progresso from "./pages/Progresso";
import Algoritmos from "./pages/programacao/Algoritmos";
import Variaveis from "./pages/programacao/Variaveis";
import Decisao from "./pages/programacao/Decisao";
import Repeticao from "./pages/programacao/Repeticao";
import Funcoes from "./pages/programacao/Funcoes";
import ArraysListas from "./pages/programacao/ArraysListas";
import ClassesObjetos from "./pages/poo/ClassesObjetos";
import AtributosMetodos from "./pages/poo/AtributosMetodos";
import Encapsulamento from "./pages/poo/Encapsulamento";
import Heranca from "./pages/poo/Heranca";
import Polimorfismo from "./pages/poo/Polimorfismo";
import AplicacaoPraticaPOO from "./pages/poo/AplicacaoPraticaPOO";
import ConceitosFundamentais from "./pages/basesdados/ConceitosFundamentais";
import ModeloER from "./pages/basesdados/ModeloER";
import ModeloRelacional from "./pages/basesdados/ModeloRelacional";
import SQLDDL from "./pages/basesdados/SQLDDL";
import SQLDML from "./pages/basesdados/SQLDML";
import AplicacaoPraticaBD
  from "./pages/basesdados/AplicacaoPraticaBD";
import ArquiteturaAplicacoes
  from "./pages/ligacaobd/ArquiteturaAplicacoes";
import TecnologiasAcessoDados
  from "./pages/ligacaobd/TecnologiasAcessoDados";
import OperacoesCRUD from "./pages/ligacaobd/OperacoesCRUD";
import RestAPI from "./pages/ligacaobd/RestAPI";
import SegurancaErros from "./pages/ligacaobd/SegurancaErros";
import AplicacaoFullStack from "./pages/ligacaobd/AplicacaoFullStack";
import IdeiaAnteprojeto from "./pages/laboratoriopap/IdeiaAnteprojeto";
import PlaneamentoGantt
  from "./pages/laboratoriopap/PlaneamentoGantt";
import AnaliseModelacao
  from "./pages/laboratoriopap/AnaliseModelacao";
import DesenvolvimentoGitHub
  from "./pages/laboratoriopap/DesenvolvimentoGitHub";
import RelatorioDefesa
  from "./pages/laboratoriopap/RelatorioDefesa";

import "./App.css";

function App() {
  return (
    <div className="app">

      <MenuNavegacao />

      <Routes>
        <Route path="/" element={<Inicio />} />

        <Route path="/programacao" element={<Programacao />} />

        <Route path="/poo" element={<POO />} />
        <Route path="/poo/classes-objetos" element={<ClassesObjetos />} />
        <Route path="/poo/atributos-metodos" element={<AtributosMetodos />} />
        <Route path="/poo/encapsulamento" element={<Encapsulamento />} />
        <Route path="/poo/heranca" element={<Heranca />} />
        <Route
          path="/poo/polimorfismo"
          element={<Polimorfismo />}
        />
        <Route
          path="/poo/aplicacao-pratica"
          element={<AplicacaoPraticaPOO />}
        />

        <Route path="/bases-dados" element={<BasesDados />} />
        <Route path="/bases-dados/conceitos-fundamentais"
          element={<ConceitosFundamentais />} />
        <Route path="/bases-dados/modelo-er" element={<ModeloER />}
        />
        <Route path="/bases-dados/modelo-relacional"
          element={<ModeloRelacional />} />
        <Route path="/bases-dados/sql-ddl"
          element={<SQLDDL />} />
        <Route
          path="/bases-dados/sql-dml"
          element={<SQLDML />}
        />
        <Route
          path="/bases-dados/aplicacao-pratica"
          element={<AplicacaoPraticaBD />}
        />

        <Route path="/ligacao-bd" element={<LigacaoBD />} />
        <Route path="/ligacao-bd/arquitetura"
          element={<ArquiteturaAplicacoes />} />
        <Route
          path="/ligacao-bd/tecnologias-acesso-dados"
          element={<TecnologiasAcessoDados />}
        />
        <Route
          path="/ligacao-bd/crud"
          element={<OperacoesCRUD />}
        />
        <Route
          path="/ligacao-bd/rest-api"
          element={<RestAPI />}
        />
        <Route
          path="/ligacao-bd/full-stack"
          element={<AplicacaoFullStack />}
        />
        <Route
          path="/ligacao-bd/seguranca-erros"
          element={<SegurancaErros />}
        />
        <Route path="/desafios" element={<Desafios />} />

        <Route path="/laboratorio-pap" element={<LaboratorioPAP />} />
        <Route
          path="/laboratorio-pap/ideia-anteprojeto"
          element={<IdeiaAnteprojeto />}
        />
        <Route
          path="/laboratorio-pap/planeamento-gantt"
          element={<PlaneamentoGantt />}
        />
        <Route
          path="/laboratorio-pap/analise-modelacao"
          element={<AnaliseModelacao />}
        />

        <Route
          path="/laboratorio-pap/desenvolvimento-github"
          element={<DesenvolvimentoGitHub />}
        />
        <Route
          path="/laboratorio-pap/relatorio-defesa"
          element={<RelatorioDefesa />}
        />

        <Route path="/progresso" element={<Progresso />} />

        <Route
          path="/programacao/algoritmos"
          element={<Algoritmos />}
        />
        <Route
          path="/programacao/variaveis"
          element={<Variaveis />}
        />
        <Route
          path="/programacao/decisao"
          element={<Decisao />}
        />
        <Route
          path="/programacao/repeticao"
          element={<Repeticao />}
        />
        <Route
          path="/programacao/funcoes"
          element={<Funcoes />}
        />
        <Route
          path="/programacao/arrays-listas"
          element={<ArraysListas />}
        />

      </Routes>

    </div>
  );
}

export default App;
