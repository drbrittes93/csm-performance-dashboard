let clientsData = [];

const supabaseUrl = window.supabaseConfig?.url;
const supabaseKey = window.supabaseConfig?.key;

const supabase = supabase.createClient(supabaseUrl, supabaseKey);

async function loadClientsFromSupabase() {
  const { data, error } = await supabase
    .from('clients')
    .select('*');

  if (error) {
    console.error('Erro ao carregar dados do Supabase:', error);
    return [];
  }

  return data.map((item) => ({
    client: item.client,
    segment: item.segment,
    owner: item.owner,
    status: item.status,
    risk: item.risk,
    phase: item.phase,
    lastContact: item.last_contact,
    nextFollowUp: item.next_follow_up,
    contacts7d: item.contacts_7d,
    meetings7d: item.meetings_7d,
    responseTime: item.response_time,
    openIssues: item.open_issues,
    resolvedIssues: item.resolved_issues,
    implementationSteps: item.implementation_steps,
    implTimeDays: item.impl_time_days,
    riskReason: item.risk_reason,
    modulesContracted: item.modules_contracted,
    modulesActive: item.modules_active,
    monthlyRevenue: item.monthly_revenue,
    cancelRequest: item.cancel_request,
    revenueAtRisk: item.revenue_at_risk,
    nps: item.nps,
    complaints: item.complaints,
    compliments: item.compliments,
    tasksDone: item.tasks_done,
    tasksLate: item.tasks_late,
    followUpsPending: item.follow_ups_pending,
    priority: item.priority,
  }));
}

async function init() {
  clientsData = await loadClientsFromSupabase();
  render();
}

init();

const updatedAt = document.getElementById('updatedAt');
const kpiCards = document.getElementById('kpiCards');
const statusSummary = document.getElementById('statusSummary');
const riskSummary = document.getElementById('riskSummary');
const activityChart = document.getElementById('activityChart');
const criticalClients = document.getElementById('criticalClients');

function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
}

function createCard(title, value, description, colorClass = 'pill-blue') {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <div>
      <strong>${value}</strong>
      <span>${title}</span>
    </div>
    <div class="status-item">
      <span>${description}</span>
      <span class="status-pill ${colorClass}">${value}</span>
    </div>
  `;
  return card;
}

function createStatusItem(label, value, colorClass) {
  const item = document.createElement('div');
  item.className = 'status-item';
  item.innerHTML = `
    <span class="label">${label}</span>
    <span>${value}</span>
  `;
  item.querySelector('span:last-child').className = `status-pill ${colorClass}`;
  return item;
}

function render() {
  updatedAt.textContent = new Date().toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const totalClients = clientsData.length;
  const activeClients = clientsData.filter((item) => item.status === 'Ativo').length;
  const riskClients = clientsData.filter((item) => item.risk === 'Alto' || item.risk === 'Médio').length;
  const averageResponse = (
    clientsData.reduce((sum, item) => sum + item.responseTime, 0) / totalClients
  ).toFixed(1);
  const implantationClients = clientsData.filter((item) => item.phase.includes('Implantação')).length;
  const revenueManaged = clientsData.reduce((sum, item) => sum + item.monthlyRevenue, 0);
  const npsAverage = (
    clientsData.filter((item) => item.nps > 0).reduce((sum, item) => sum + item.nps, 0) /
    clientsData.filter((item) => item.nps > 0).length || 0
  ).toFixed(1);
  const tasksDone = clientsData.reduce((sum, item) => sum + item.tasksDone, 0);
  const tasksLate = clientsData.reduce((sum, item) => sum + item.tasksLate, 0);
  const followUpsPending = clientsData.reduce((sum, item) => sum + item.followUpsPending, 0);

  kpiCards.innerHTML = '';
  kpiCards.appendChild(createCard('Clientes acompanhados', totalClients, 'Número total de clientes', 'pill-blue'));
  kpiCards.appendChild(createCard('Clientes ativos', activeClients, 'Carteira ativa', 'pill-green'));
  kpiCards.appendChild(createCard('Clientes em risco', riskClients, 'Risco alto ou médio', 'pill-red'));
  kpiCards.appendChild(createCard('Tempo médio resposta', `${averageResponse}h`, 'Média por cliente', 'pill-yellow'));
  kpiCards.appendChild(createCard('Em implantação', implantationClients, 'Clientes em onboarding', 'pill-blue'));
  kpiCards.appendChild(createCard('Receita sob gestão', formatCurrency(revenueManaged), 'Valor mensal', 'pill-green'));

  const statusCounts = {
    Ativo: 0,
    'Em implantação': 0,
    'Em risco': 0,
    Parado: 0,
  };

  const riskCounts = { Alto: 0, Médio: 0, Baixo: 0 };
  const contactSum = clientsData.reduce((sum, item) => sum + item.contacts7d, 0);
  const meetingSum = clientsData.reduce((sum, item) => sum + item.meetings7d, 0);

  clientsData.forEach((item) => {
    if (statusCounts[item.status] !== undefined) statusCounts[item.status] += 1;
    if (riskCounts[item.risk] !== undefined) riskCounts[item.risk] += 1;
  });

  statusSummary.innerHTML = '';
  Object.entries(statusCounts).forEach(([label, value]) => {
    const colorClass = label === 'Ativo' ? 'pill-green' : label === 'Em risco' ? 'pill-red' : 'pill-yellow';
    statusSummary.appendChild(createStatusItem(label, value, colorClass));
  });

  riskSummary.innerHTML = '';
  Object.entries(riskCounts).forEach(([label, value]) => {
    const colorClass = label === 'Baixo' ? 'pill-green' : label === 'Médio' ? 'pill-yellow' : 'pill-red';
    riskSummary.appendChild(createStatusItem(label, value, colorClass));
  });

  activityChart.innerHTML = `
    <div class="chart-row">
      <span>Contatos últimos 7 dias</span>
      <strong>${contactSum}</strong>
    </div>
    <div class="bar-bar"><div class="bar-fill pill-blue" style="width: ${Math.min(100, (contactSum / 70) * 100)}%"></div></div>
    <div class="chart-row">
      <span>Reuniões últimos 7 dias</span>
      <strong>${meetingSum}</strong>
    </div>
    <div class="bar-bar"><div class="bar-fill pill-green" style="width: ${Math.min(100, (meetingSum / 30) * 100)}%"></div></div>
    <div class="chart-row">
      <span>Tempo médio de resposta</span>
      <strong>${averageResponse}h</strong>
    </div>
    <div class="bar-bar"><div class="bar-fill pill-yellow" style="width: ${Math.min(100, (averageResponse / 24) * 100)}%"></div></div>
  `;

  const sortedCritical = [...clientsData]
    .filter((item) => item.risk === 'Alto' || item.priority === 'Alta')
    .sort((a, b) => (b.monthlyRevenue || 0) - (a.monthlyRevenue || 0))
    .slice(0, 5);

  criticalClients.innerHTML = '';
  sortedCritical.forEach((item) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.client}</td>
      <td>${item.status}</td>
      <td>${item.risk}</td>
      <td>${item.riskReason}</td>
      <td>${formatCurrency(item.monthlyRevenue)}</td>
    `;
    criticalClients.appendChild(row);
  });
}

render();
