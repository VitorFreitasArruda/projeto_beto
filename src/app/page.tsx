'use client';

import React from 'react';
import Cabecalho from '../components/Cabecalho';
import Navbar from '../components/Navbar';
import Layout from '../components/Layout';
import Artigo, { ItemFaq } from '../components/Artigo';
import Equipe from '../components/Equipe';
import Rodape from '../components/Rodape';

export default function Home() {
  const listaArtigos = [
    {
      titulo: 'O Design Universal para a Aprendizagem (DUA) no Ensino a Distância para Estudantes com Deficiência Intelectual',
      resumo: 'Uma análise prática de como a flexibilização pedagógica, o uso de mídias multimodais e a simplificação de comandos no ambiente virtual reduzem barreiras cognitivas e promovem a autonomia e a equidade no aprendizado online.',
      conteudoCompleto: 'O avanço do Ensino a Distância (EAD) trouxe o desafio de transformar plataformas virtuais de aprendizagem em espaços verdadeiramente inclusivos. Para estudantes com deficiência intelectual, a acessibilidade vai muito além da infraestrutura tecnológica; ela reside na arquitetura pedagógica. Pesquisas baseadas no Design Universal para a Aprendizagem (DUA) apontam que os ambientes virtuais precisam oferecer múltiplos meios de representação, expressão e engajamento. Na prática, isso significa que o conteúdo não deve ser apresentado apenas de forma textual, mas sim combinado com recursos multimodais, como vídeos curtos explicativos, infográficos limpos e suportes em áudio. Estudos institucionais revelam que interfaces saturadas de informações visuais ou com menus complexos geram sobrecarga cognitiva, dificultando a retention do conhecimento. Boas práticas de acessibilidade cognitiva incluem a implementação de uma linguagem simplificada (evitando termos excessivamente abstratos sem contextualização direta), comandos lineares e intuitivos, ícones de navegação padronizados e a disponibilização de ferramentas de apoio, como cronômetros visuais flexíveis e resumos em tópicos. Ao estruturar trilhas de aprendizagem que respeitam diferentes tempos de processamento, o EAD deixa de ser uma barreira e passa a funcionar como uma ferramenta de autonomia, permitindo que o estudante gerencie seu próprio percurso com igualdade de oportunidades.'
    },
    {
      titulo: 'Tecnologias Assistivas e a Experiência de Navegação de Alunos com Deficiência Visual em Plataformas Virtuais',
      resumo: 'Conheça os pilares técnicos essenciais — como compatibilidade com leitores de tela, navegação via teclado e audiodescrição — fundamentais para garantir o acesso pleno de estudantes cegos e com baixa visão ao EAD.',
      conteudoCompleto: 'A inclusão de estudantes com deficiência visual (cegos e pessoas com baixa visão) no ecossistema de ensino online depende diretamente da conformidade das plataformas com as diretrizes internacionais de acessibilidade na Web (WCAG). Para quem utiliza leitores de tela (como NVDA ou JAWS), o código por trás da página precisa ser impecável: elements gráficos devem conter textos alternativos descritivos (atributo alt), e os cabeçalhos devem seguir uma ordem lógica estruturada (H1, H2, H3) para permitir o escaneamento mental do site. Dados científicos de centros de acessibilidade digital indicam que a ausência de etiquetas corretas em botões de formulários é um dos maiores motivos de evasão de alunos cegos em cursos online. Além disso, a navegação deve ser totalmente realizável por meio do teclado, sem a obrigatoriedade do uso do mouse. Para alunos com baixa visão, as boas práticas existem através de ferramentas nativas de alto contraste, opções para redimensionamento de fontes sem distorção do layout e espaçamento adequado de links para evitar cliques errados. A incorporação sistemática da audiodescrição em conteúdos de vídeo e o cuidado com o contraste de cores transformam a experiência de navegação em uma jornada fluida, permitindo que o estudante foque no conteúdo acadêmico e não nos obstáculos da interface.'
    },
    {
      titulo: 'Ecossistemas de Aprendizagem Acessíveis: O Papel da Mediação e do Suporte Técnico Humanizado no EAD Inclusivo',
      resumo: 'O sucesso da inclusão no ensino online depende do equilíbrio entre ferramentas tecnológicas automatizadas e uma rede robusta de tutoria capacitada em inclusão e adaptação curricular contínua.',
      conteudoCompleto: 'Embora os recursos técnicos de acessibilidade digital sejam indispensáveis, estudos publicados em bases científicas de educação mostram que a tecnologia por si só não sustenta o processo de inclusão se não houver um ecossistema de suporte planejado. A implementação de plataformas acessíveis exige uma cultura institucional que capacite professores, designers instrucionais e tutores online no atendimento às necessidades específicas dos discentes. No caso de alunos com deficiência intelectual, por exemplo, a mediação pedagógica atua na quebra de atividades complexas em etapas menores e no feedback contínuo e encorajador. Para o público com deficiência visual, o suporte humanizado se traduz na garantia de que todos os materiais complementares em PDF enviados externamente estejam devidamente convertidos em formatos legíveis por sintetizadores de voz. Pesquisas empíricas revelam que canais diretos de comunicação e centrais de ajuda acessíveis reduzem o isolamento do estudante e aumentam as taxas de conclusão de curso. Promover a acessibilidade no EAD de maneira holística significa alinhar softwares configurados segundo o design universal com uma equipe pedagógica treinada, garantindo que o direito à educação de qualidade seja exercido de forma plena, interativa e emancipatória.'
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-500 selection:text-white scroll-smooth">
      {/* 1. CABEÇALHO */}
      <Cabecalho />
      
      {/* 2. MENU DE NAVEGAÇÃO COM LINKS SEGUROS */}
      <Navbar />
      
      {/* 3. BANNER PRINCIPAL (Hero Section) com Fallback Seguro de Cores */}
      <section className="w-full bg-slate-950 text-white py-20 px-4 border-b border-slate-900">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-400 font-semibold text-xs rounded-full border border-blue-500/20 uppercase tracking-widest">
            Pesquisa & Inovação Tecnológica
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Construindo a Educação sem Barreiras Digitais
          </h2>
          <p className="text-slate-400 text-base md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Aprofunde seus conhecimentos em soluções de acessibilidade computacional e arquitetura 
            pedagógica inclusiva aplicadas ao Ensino a Distância.
          </p>
          <div className="pt-4">
            <a href="#artigos" className="inline-block bg-blue-600 text-white px-8 py-3.5 rounded-xl font-medium text-sm hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/20 cursor-pointer">
              Explorar Artigos Científicos
            </a>
          </div>
        </div>
      </section>

      <Layout>
        {/* 4. SOBRE O PROJETO */}
        <section className="mb-20 bg-white p-8 md:p-10 rounded-2xl border border-slate-100 text-center md:text-left space-y-4">
          <h2 className="text-2xl font-bold text-slate-950">Sobre o Projeto</h2>
          <p className="text-slate-600 leading-relaxed">
            Este portal acadêmico foi idealizado para examinar o impacto das diretrizes de acessibilidade 
            digital no EAD. Através da convergência entre computação e práticas pedagógicas, buscamos analisar como 
            a estruturação inteligente de ambientes virtuais pode acolher plenamente estudantes com deficiências 
            visuais e intelectuais, transformando leis de inclusão em códigos funcionais.
          </p>
        </section>

        {/* 5. DESTAQUES DE SERVIÇOS/CONTEÚDOS */}
        <section className="mb-20 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-slate-950">Pilares da Acessibilidade</h2>
            <p className="text-sm text-slate-500">Áreas fundamentais estudadas em nossa pesquisa</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-100 space-y-3">
              <div className="text-2xl">👁️</div>
              <h3 className="font-bold text-slate-900 text-lg">Acessibilidade Visual</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Desenvolvimento focado em compatibilidade estrita com leitores de tela, navegação via teclado estruturada e regras de alto contraste visual.</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-100 space-y-3">
              <div className="text-2xl">🧠</div>
              <h3 className="font-bold text-slate-900 text-lg">Acessibilidade Cognitiva</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Aplicação de conceitos de linguagem simplificada, trilhas lineares previsíveis e redução drástica de poluentes visuais nas interfaces.</p>
            </div>
          </div>
        </section>

        {/* 6. BENEFÍCIOS OU DIFERENCIAIS */}
        <section className="mb-20 bg-slate-900 text-white p-8 md:p-12 rounded-2xl border border-slate-800 space-y-8">
          <h2 className="text-2xl font-bold text-center">Por que o Design Universal (DUA)?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="space-y-2">
              <div className="text-blue-400 font-bold text-3xl">01</div>
              <h4 className="font-semibold text-slate-200">Autonomia Real</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Permite que o próprio estudante navegue, interaja e complete avaliações de forma independente.</p>
            </div>
            <div className="space-y-2">
              <div className="text-blue-400 font-bold text-3xl">02</div>
              <h4 className="font-semibold text-slate-200">Equidade Pedagógica</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Garante que o mesmo conteúdo de alta qualidade seja absorvido de formas diferentes e eficientes.</p>
            </div>
            <div className="space-y-2">
              <div className="text-blue-400 font-bold text-3xl">03</div>
              <h4 className="font-semibold text-slate-200">Conformidade Legal</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Alinhamento completo com os parâmetros de usabilidade da LBI e recomendações internacionais WCAG.</p>
            </div>
          </div>
        </section>

        {/* 7. ARTIGOS OU NOTÍCIAS RECENTES */}
        <section id="artigos" className="space-y-6 mb-20 scroll-mt-24">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-2xl font-bold text-slate-950 tracking-tight">Artigos Científicos Publicados</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {listaArtigos.map((artigo, index) => (
              <Artigo 
                key={index}
                titulo={artigo.titulo}
                resumo={artigo.resumo}
                conteudoCompleto={artigo.conteudoCompleto}
              />
            ))}
          </div>
        </section>

        {/* 8. DEPOIMENTOS DE USUÁRIOS */}
        <section className="mb-20 space-y-8">
          <h2 className="text-2xl font-bold text-center text-slate-950">Vozes da Inclusão</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-100 p-6 rounded-xl border border-slate-200/60 italic text-slate-700 text-sm space-y-4">
              <p>{"\"Pela primeira vez consegui navegar em um portal de pós-graduação sem precisar que alguém lesse os botões de envio para mim. A acessibilidade via teclado salvou minha experiência.\""}</p>
              <span className="block font-semibold text-slate-900 not-italic text-xs">— Mariana S., Estudante com Deficiência Visual</span>
            </div>
            <div className="bg-slate-100 p-6 rounded-xl border border-slate-200/60 italic text-slate-700 text-sm space-y-4">
              <p>{"\"As interfaces limpas e os caminhos diretos permitiram que meu filho mantivesse o foco e completasse os módulos com calma. Linguagem simplificada é tudo.\""}</p>
              <span className="block font-semibold text-slate-900 not-italic text-xs">— Roberto F., Pai de aluno com TEA e Deficiência Intelectual</span>
            </div>
          </div>
        </section>

        {/* 9. GALERIA DE IMAGENS */}
        <section className="mb-20 space-y-6">
          <h2 className="text-2xl font-bold text-center text-slate-950">Ambientes de Pesquisa</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="aspect-video bg-slate-200 rounded-xl flex items-center justify-center font-medium text-xs text-slate-500 shadow-inner">Laboratório de UX</div>
            <div className="aspect-video bg-slate-300 rounded-xl flex items-center justify-center font-medium text-xs text-slate-600 shadow-inner">Testes Assistivos</div>
            <div className="aspect-video bg-slate-200 rounded-xl flex items-center justify-center font-medium text-xs text-slate-500 shadow-inner">Mapeamento de DUA</div>
            <div className="aspect-video bg-slate-300 rounded-xl flex items-center justify-center font-medium text-xs text-slate-600 shadow-inner">Desenvolvimento UI</div>
          </div>
        </section>

        {/* 10. PERGUNTAS FREQUENTES (FAQ) */}
        <section className="mb-20 max-w-2xl mx-auto space-y-6 bg-white p-8 rounded-2xl border border-slate-100">
          <h2 className="text-2xl font-bold text-slate-950 text-center mb-4">Perguntas Frequentes</h2>
          <div className="space-y-4">
            <ItemFaq pergunta="O que é o Design Universal para a Aprendizagem?" resposta="É uma abordagem pedagógica focada em criar caminhos flexíveis de ensino, garantindo que o conteúdo seja acessível a mentes com diferentes ritmos e formas de processamento cognitivo." />
            <ItemFaq pergunta="Como os leitores de tela interpretam esse site?" resposta="Esse site foi construído seguindo a semântica de tags HTML puras, permitindo que sintetizadores de voz (como NVDA) identifiquem menus, cabeçalhos e artigos de forma linear perfeita." />
          </div>
        </section>

        {/* 11. FORMULÁRIO DE CONTATO */}
        <section id="contato" className="mb-12 max-w-xl mx-auto bg-white p-8 rounded-2xl border border-slate-100 shadow-xs space-y-4 scroll-mt-24">
          <h2 className="text-xl font-bold text-slate-900 text-center">Entre em Contato com os Pesquisadores</h2>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Nome Completo</label>
              <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm outline-none focus:border-blue-500" placeholder="Digite seu nome..." />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">E-mail Acadêmico</label>
              <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm outline-none focus:border-blue-500" placeholder="seuemail@instituicao.com" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Mensagem</label>
              <textarea rows={3} className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm outline-none focus:border-blue-500 resize-none" placeholder="Escreva sua dúvida ou contribuição científica..."></textarea>
            </div>
            <button className="w-full bg-blue-600 text-white font-medium text-sm py-3 rounded-lg hover:bg-blue-500 transition-colors cursor-pointer">Enviar Mensagem</button>
          </form>
        </section>

        {/* 12. SEÇÃO DA EQUIPE */}
        <div id="equipe" className="scroll-mt-24">
          <Equipe />
        </div>
      </Layout>

      <Rodape />
    </div>
  );
}