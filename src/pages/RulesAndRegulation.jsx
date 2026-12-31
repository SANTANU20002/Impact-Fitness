
import PageBanner from '../components/common/PageBanner';
// import './RulesAndRegulation.css';

const englishRules = [
  'Fees will not be refunded, exchanged or transferred under any circumstances.',

  'It is the responsibility of the member to compensate for any damage caused to the gym.',

  'If there is any injury or accident while exercising, the administrator will not be responsible.',

  'If you bring any valuable items, it is your responsibility to keep them safe.',

  'If any misconduct is committed by a member in the gym, their membership will be cancelled by the administrator.',

  'I have read all these rules and agree to abide by them.'
];

const gujaratiRules = [
  'ફી કોઈપણ સંજોગોમાં પાછી આપવામાં નહીં આવે, ટ્રાન્સફર તથા એક્સચેન્જ કરી દેવામાં નહીં આવે.',

  'જિમની કોઈપણ વસ્તુને નુકસાન થશે તો તેની ભરપાઈ કરવાની જવાબદારી સભ્યની રહેશે.',

  'કસરત કરતી વખતે કોઈ ઇજા કે અકસ્માત થશે તો તેની જવાબદારી સંચાલકની રહેશે નહીં.',

  'જિમમાં મોબાઇલ અથવા કોઈપણ કિંમતી વસ્તુ લાવવી નહીં. જો લાવશો તો તેની સાચવણીની જવાબદારી સભ્યની રહેશે.',

  'જિમમાં કોઈપણ પ્રકારનું ગેરવર્તન સભ્ય દ્વારા કરવામાં આવે તો સભ્યનું મેમ્બરશિપ રદ કરવામાં આવશે.',

  'મેં આ તમામ નિયમો વાંચ્યા છે અને તેનું પાલન કરવા સંમત છું.'
];

function RuleList({ rules, language }) {
  return (
    <div className="rules-list">
      {rules.map((rule, index) => (
        <div className="rules-item" key={index}>
          <span className="rules-number">
            {String(index + 1).padStart(2, '0')}
          </span>

          <p>{rule}</p>
        </div>
      ))}
    </div>
  );
}

export default function RulesAndRegulation() {
  return (
    <div className="rules-page">

      <PageBanner title="Rules & Regulations" />

      <section className="rules-section">

        <div className="rules-container">

          {/* Section Heading */}
          <div className="rules-heading">
            <span className="rules-subtitle">
              IMPACT FITNESS
            </span>

            <h2>
              GYM RULES & <span>REGULATIONS</span>
            </h2>

            <p>
              Please read and follow all the gym rules to
              maintain a safe, respectful and healthy
              workout environment for everyone.
            </p>
          </div>

          {/* English Rules */}
          <div className="rules-content">

            <div className="rules-language-heading">
              <span>01</span>
              <h3>English Rules</h3>
            </div>

            <RuleList
              rules={englishRules}
              language="english"
            />

          </div>

          {/* Gujarati Rules */}
          <div className="rules-content rules-gujarati">

            <div className="rules-language-heading">
              <span>02</span>
              <h3>જિમના નિયમો અને શરતો</h3>
            </div>

            <RuleList
              rules={gujaratiRules}
              language="gujarati"
            />

          </div>

          {/* Agreement */}
          <div className="rules-agreement">

            <div className="rules-agreement-number">
              06
            </div>

            <div>
              <h3>Member Agreement</h3>

              <p>
                By joining IMPACT FITNESS, every member
                agrees to follow the above rules and
                regulations. Your cooperation helps us
                maintain a safe and positive fitness
                environment.
              </p>
            </div>

          </div>

        </div>

      </section>

    </div>
  );
}
