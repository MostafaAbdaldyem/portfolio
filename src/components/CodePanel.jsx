import { motion } from 'framer-motion';

const lines = [
  { cls: 'syn-c', text: '# graduation project — inference endpoint' },
  { cls: '', text: '' },
  { cls: 'syn-n', text: 'from roboflow import Roboflow' },
  { cls: 'syn-n', text: 'from flask import Flask, request, jsonify' },
  { cls: '', text: '' },
  { cls: 'syn-n', text: 'app = Flask(__name__)' },
  { cls: 'syn-n', text: 'model = Roboflow(api_key=RF_KEY).workspace()' },
  { cls: 'syn-n', text: '  .project("arabic-signs").version(3).model' },
  { cls: '', text: '' },
  { cls: 'syn-d', text: '@app.route("/predict", methods=["POST"])' },
  { cls: 'syn-fn', text: 'def predict():' },
  { cls: 'syn-n', text: '  out = model.predict(request.files["frame"])' },
  { cls: 'syn-n', text: '  return jsonify(sign=out.top, conf=out.confidence)' },
];

export default function CodePanel() {
  return (
    <motion.div
      className="code-panel"
      initial={{ opacity: 0, y: 32, rotateX: 6 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1000 }}
    >
      <div className="code-panel__shine" aria-hidden="true" />
      <div className="code-panel__bar">
        <span /><span /><span />
        <code>sign_detector.py</code>
        <span className="code-panel__live"><i /> live</span>
      </div>
      <pre className="code-panel__body">
        {lines.map((line, i) => (
          <div key={i} className="code-line">
            <span className="code-line__n">{line.text ? i + 1 : ''}</span>
            <code className={line.cls}>{line.text || '\u00a0'}</code>
          </div>
        ))}
      </pre>
    </motion.div>
  );
}
