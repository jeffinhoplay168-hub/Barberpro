
import { GoogleGenAI } from "@google/genai";
import { Service, Appointment } from '../types';

// Use process.env.API_KEY directly as required by guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getStyleAdvice = async (userQuery: string, context?: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Você é um barbeiro especialista e consultor de imagem masculino experiente.
      Seu objetivo é dar conselhos curtos, diretos e estilosos sobre cortes de cabelo e barba.
      Fale de forma amigável e profissional, usando gírias leves de barbearia se apropriado.
      Contexto adicional: ${context || 'Nenhum'}.
      Pergunta do cliente: ${userQuery}`,
    });
    // Use .text property directly as per @google/genai documentation
    return response.text || "Desculpe, estou com dificuldade para pensar em um estilo agora. Tente novamente.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Ocorreu um erro ao consultar o especialista virtual. Verifique sua conexão.";
  }
};

export const getDailyBriefing = async (appointments: Appointment[], services: Service[]): Promise<string> => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const todayAppointments = appointments.filter(a => a.date === today);
    
    // Enrich appointment data with service names
    const enrichedAppointments = todayAppointments.map(app => {
      const appServices = services.filter(s => app.serviceIds.includes(s.id));
      const serviceNames = appServices.map(s => s.name).join(', ');
      return `${app.time} - ${app.clientName} (${serviceNames || 'Serviço desconhecido'}) - Status: ${app.status}`;
    }).join('\n');

    if (enrichedAppointments.length === 0) {
      return "Hoje você não tem agendamentos. Um ótimo dia para organizar a barbearia ou promover serviços nas redes sociais!";
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Você é o gerente virtual de uma barbearia de alto nível.
      Analise os agendamentos de hoje e gere um "Briefing Diário" para o barbeiro.
      Destaque horários cheios, possíveis lacunas para descanso e dê uma dica motivacional curta.
      Use formatação Markdown simples.
      
      Agendamentos de Hoje (${today}):
      ${enrichedAppointments}`,
    });

    // Use .text property directly as per @google/genai documentation
    return response.text || "Não foi possível gerar o briefing no momento.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Erro ao gerar o briefing diário.";
  }
};