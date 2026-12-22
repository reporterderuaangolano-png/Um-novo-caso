export const CASE = {
  id: 'DET-001', title: 'O Colar Desaparecido', location: 'Residência Aurora, Luanda', difficulty: 'Fácil',
  intro: 'Durante uma recepção privada na Residência Aurora, um colar de família desapareceu do escritório. A casa não foi arrombada. Três pessoas tiveram acesso à zona reservada. A tua missão é reconstruir o que aconteceu e apresentar uma acusação sustentada por provas.',
  suspects: [
    {id:'helena',name:'Helena Manuel',role:'Organizadora da recepção',bio:'Conhece a casa e coordenou a entrada dos convidados.',motive:'Tinha dívidas pessoais e conhecia o valor do colar.',truth:'Helena esteve no escritório mais cedo para preparar a vitrina, mas saiu antes do desaparecimento.'},
    {id:'roberto',name:'Roberto Afonso',role:'Responsável pela segurança',bio:'Controlava a entrada e a saída de pessoas durante a recepção.',motive:'Tinha acesso às chaves e conhecia os pontos cegos das câmaras.',truth:'Roberto desligou uma câmara por ordem de manutenção, mas não retirou o colar.'},
    {id:'miguel',name:'Miguel Domingos',role:'Técnico de manutenção',bio:'Foi chamado para verificar uma falha eléctrica no corredor de serviço.',motive:'Tinha acesso temporário ao corredor e precisava de dinheiro.',truth:'Miguel aproveitou a interrupção eléctrica para entrar no escritório e retirar o colar.'}
  ],
  scenes: [
    {id:'sala',name:'Sala principal',desc:'A recepção terminou há pouco. Os convidados já saíram e restam copos, cadeiras deslocadas e algumas marcas no chão.',items:[{id:'copo',name:'Copo junto à porta',desc:'Um copo com marcas de batom. Não permite identificar quem esteve no escritório.',kind:'object'},{id:'agenda',name:'Agenda da recepção',desc:'A agenda confirma que Helena organizou a circulação dos convidados e que Miguel foi chamado às 21h10.',kind:'document'}]},
    {id:'escritorio',name:'Escritório',desc:'A vitrina está fechada, mas vazia. A janela encontra-se entreaberta. Há sinais de que alguém mexeu no quadro eléctrico auxiliar.',items:[{id:'vitrina',name:'Vitrina vazia',desc:'A fechadura não apresenta sinais de arrombamento. Foi aberta com uma chave ou código autorizado.',kind:'physical'},{id:'fibra',name:'Fibra azul na vitrina',desc:'Uma fibra azul ficou presa na dobradiça interior da vitrina.',kind:'physical'},{id:'quadro',name:'Quadro eléctrico auxiliar',desc:'O disjuntor do escritório foi desligado manualmente durante alguns minutos.',kind:'technical'}]},
    {id:'corredor',name:'Corredor de serviço',desc:'O corredor liga a arrecadação ao escritório. A iluminação apresenta marcas recentes de intervenção.',items:[{id:'luva',name:'Luva de trabalho',desc:'Uma luva azul de manutenção foi encontrada atrás de uma caixa de ferramentas.',kind:'physical'},{id:'ordem',name:'Ordem de serviço',desc:'A ordem confirma que Miguel foi chamado para verificar a iluminação do corredor às 21h10.',kind:'document'},{id:'chave',name:'Registo da chave técnica',desc:'O livro de controlo indica que a chave de acesso técnico foi entregue a Miguel e devolvida depois da falha eléctrica.',kind:'document'}]},
    {id:'seguranca',name:'Posto de segurança',desc:'O monitor mostra o registo de funcionamento das câmaras e as anotações do segurança.',items:[{id:'registo',name:'Registo das câmaras',desc:'A câmara do corredor ficou sem imagem entre as 21h18 e as 21h26. A interrupção foi registada manualmente.',kind:'digital'},{id:'nota',name:'Nota do segurança',desc:'Roberto anotou que a falha foi comunicada por rádio e que não recebeu autorização para entrar no escritório.',kind:'document'}]}
  ],
  evidence: [
    {id:'copo',name:'Copo junto à porta',scene:'Sala principal',essential:false,clue:'O copo não permite identificar quem esteve no escritório.'},
    {id:'agenda',name:'Agenda da recepção',scene:'Sala principal',essential:false,clue:'Miguel foi chamado às 21h10.'},
    {id:'vitrina',name:'Vitrina sem arrombamento',scene:'Escritório',essential:true,clue:'O autor tinha acesso autorizado à chave ou ao código.'},
    {id:'fibra',name:'Fibra azul',scene:'Escritório',essential:true,clue:'A fibra é compatível com o tecido das luvas de manutenção.'},
    {id:'quadro',name:'Disjuntor desligado',scene:'Escritório',essential:true,clue:'A falha eléctrica foi provocada manualmente.'},
    {id:'luva',name:'Luva de manutenção',scene:'Corredor de serviço',essential:true,clue:'A luva azul corresponde à fibra encontrada na vitrina.'},
    {id:'ordem',name:'Ordem de serviço',scene:'Corredor de serviço',essential:true,clue:'Miguel tinha uma razão legítima para circular no corredor.'},
    {id:'chave',name:'Registo da chave técnica',scene:'Corredor de serviço',essential:true,clue:'Miguel recebeu a chave técnica durante a intervenção.'},
    {id:'registo',name:'Registo das câmaras',scene:'Posto de segurança',essential:true,clue:'A câmara ficou desligada no intervalo relevante.'},
    {id:'nota',name:'Nota do segurança',scene:'Posto de segurança',essential:false,clue:'Roberto registou a falha e não tinha autorização para entrar.'}
  ],
  interviews: {
    helena:[
      {q:'Esteve no escritório durante a recepção?',a:'Estive antes da chegada dos convidados para verificar a vitrina. Depois fiquei na sala principal.',unlocks:'A agenda confirma a presença de Helena mais cedo, mas não no intervalo do desaparecimento.'},
      {q:'Conhecia o valor do colar?',a:'Sim. Era uma peça de família, mas não tinha motivo para a retirar.'},
      {q:'Viu Miguel durante a noite?',a:'Vi-o entrar pelo corredor de serviço depois de ser chamado para a iluminação.'}
    ],
    roberto:[
      {q:'Porque ficou a câmara sem imagem?',a:'Recebi indicação de uma falha no circuito. Registei a interrupção no livro de serviço.'},
      {q:'Entrou no escritório?',a:'Não. O meu posto é o acesso principal e não tinha autorização para entrar naquela divisão.'},
      {q:'Quem pediu assistência técnica?',a:'A chamada foi feita para Miguel, que conhecia a instalação eléctrica.'}
    ],
    miguel:[
      {q:'Porque esteve na residência?',a:'Fui chamado para verificar a iluminação do corredor de serviço.'},
      {q:'Entrou no escritório?',a:'Não. Limitei-me ao corredor e à zona do quadro eléctrico.'},
      {q:'Porque existe uma luva sua no corredor?',a:'Deixei lá o equipamento depois de terminar a intervenção.'},
      {q:'Como explica a fibra azul na vitrina?',a:'Não sei. As minhas luvas são azuis, mas não entrei no escritório.'}
    ]
  },
  timeline: [
    '20h30 — Helena verifica a vitrina antes da recepção.',
    '21h10 — Miguel é chamado para verificar a iluminação.',
    '21h18 — A câmara do corredor fica sem imagem.',
    '21h20 — O disjuntor do escritório é desligado manualmente.',
    '21h26 — A imagem da câmara é restabelecida.',
    '21h40 — O desaparecimento do colar é comunicado.'
  ],
  solution: {culprit:'miguel', motive:'A necessidade de dinheiro levou Miguel a aproveitar o acesso temporário à residência.', method:'Desligou manualmente o disjuntor, aproveitou a interrupção da câmara, abriu a vitrina com acesso obtido durante a intervenção e retirou o colar.', required:['vitrina','fibra','quadro','luva','ordem','chave','registo']}
};

export const STORAGE_KEY = 'detective-save-v1';
export function freshState(){ return {player:{name:'Detective',xp:0,rank:'Recruta'}, collected:[], interviewed:{}, scene:'sala', deductions:[], accusation:null, completed:false, score:0, started:false, hints:0}; }
export function evaluateAccusation(state, answer){
  const correctPerson = answer.suspect === CASE.solution.culprit;
  const correctMotive = answer.motive === 'money';
  const correctMethod = answer.method === 'power';
  const requiredFound = CASE.solution.required.filter(id=>state.collected.includes(id)).length;
  const evidenceScore = Math.round((requiredFound/CASE.solution.required.length)*200);
  const score = (correctPerson?300:0)+(correctMotive?150:0)+(correctMethod?200:0)+evidenceScore+Math.min(100,Object.values(state.interviewed).reduce((n,a)=>n+a.length,0)*10)+Math.max(0,50-state.hints*10);
  return {correct:correctPerson&&correctMotive&&correctMethod&&requiredFound>=4,correctPerson,correctMotive,correctMethod,requiredFound,score:Math.min(1000,score)};
}
export function rankForXP(xp){ if(xp>=12000)return 'Inspector-chefe';if(xp>=7000)return 'Inspector';if(xp>=3500)return 'Detective sénior';if(xp>=1500)return 'Detective';if(xp>=500)return 'Detective júnior';return 'Recruta'; }
