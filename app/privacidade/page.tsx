import { meta } from '@/lib/meta';
import { PageHero, Section } from '@/components/blocks';

export const metadata = meta('/privacidade', 'Política de Privacidade (LGPD) e Termos | F4 Partners', 'Política de Privacidade conforme a LGPD e termos de uso do site da F4 Partners Consultoria.');

export default function Privacidade() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Política de Privacidade e Termos" sub="Transparência sobre como tratamos os seus dados pessoais." />
      <Section className="!pt-0">
        <div className="prose-f4 max-w-3xl">
          <h2>1. Controlador</h2><p>F4 Partners Consultoria é a controladora dos dados pessoais coletados neste site, nos termos da Lei Geral de Proteção de Dados (Lei 13.709/2018).</p>
          <h2>2. Dados coletados</h2><p>Nome, e-mail, telefone/WhatsApp, faixa de patrimônio e respostas do Diagnóstico 360°, fornecidos voluntariamente em nossos formulários.</p>
          <h2>3. Finalidades e base legal</h2><ul><li>Responder solicitações e entrar em contato (consentimento e procedimentos preliminares).</li><li>Apresentar o resultado do diagnóstico e propostas de serviços.</li><li>Cumprir obrigações legais e regulatórias.</li></ul>
          <h2>4. Compartilhamento</h2><p>Os formulários são processados por provedor de envio (Web3Forms). Não vendemos dados pessoais. Podemos compartilhar com prestadores essenciais sob dever de confidencialidade.</p>
          <h2>5. Direitos do titular</h2><p>Você pode solicitar confirmação, acesso, correção, anonimização, portabilidade, eliminação e revogação do consentimento pelo e-mail privacidade@f4partners.com.br.</p>
          <h2>6. Retenção e segurança</h2><p>Mantemos os dados pelo tempo necessário às finalidades informadas e adotamos medidas técnicas e administrativas de proteção.</p>
          <h2>7. Termos de uso</h2><p>O conteúdo deste site é informativo e não constitui oferta, recomendação de investimento, aconselhamento jurídico ou tributário, nem promessa de rentabilidade. Rentabilidade passada não garante resultados futuros. Investimentos envolvem riscos, inclusive perda do capital.</p>
          <h2>8. Armazenamento local</h2><p>Usamos o armazenamento local do navegador apenas para lembrar sua preferência de idioma.</p>
        </div>
      </Section>
    </>
  );
}
