/* Runtime readiness evidence verifier.
   Evidence is accepted only from a component-specific verifier implemented here.
   The current world has no complete production verifier for its required gates. */
(function (root) {
  'use strict';

  const REQUIRED = [
    'worldRules', 'deedResolvers', 'ecology', 'population', 'minds', 'observer',
    'persistence', 'mapProjection', 'eventRenderer', 'cinematicScenes',
    'sharedStateIntegration', 'endToEndVerification', 'worldOpening',
    'deedExecution', 'memoryLifecycle', 'multiAgentOrchestration', 'providerSecurity',
    'timeSkip', 'cameraControls', 'geographicRealization', 'mapQuality',
    'deviceCompatibility', 'chronicleProjection'
  ];
  const VERSION = 'readiness-audit-v1';
  const TEST_MARKER = 'worldsmith-node-test-fixture-only';
  const VERIFIED_COMPONENTS = Object.freeze({});
  const clone = value => value == null ? value : JSON.parse(JSON.stringify(value));

  function audit() {
    const components = REQUIRED.map(component => {
      const verifier = VERIFIED_COMPONENTS[component];
      return {
        component,
        status: verifier ? 'verifier-implemented' : 'blocked',
        verifierId: verifier ? verifier.id : null,
        reason: verifier ? 'Verifier exists but has not issued a passing audit.' :
          'No component-specific production verifier currently exists; implementation presence or a text label is not readiness evidence.'
      };
    });
    return {
      schemaVersion: 1,
      verifierVersion: VERSION,
      ready: components.every(item => item.status === 'verified'),
      components,
      missing: components.filter(item => item.status !== 'verified').map(item => item.component)
    };
  }

  function validateEvidence(component, evidence) {
    if (!REQUIRED.includes(component)) return { ok: false, reason: 'unknown readiness component' };
    if (!evidence || typeof evidence !== 'object' || Array.isArray(evidence)) {
      return { ok: false, reason: 'structured verifier evidence is required' };
    }
    if (typeof module !== 'undefined' && module.exports && evidence.testOnly === TEST_MARKER &&
        evidence.schemaVersion === 1 && evidence.component === component) {
      return { ok: true, testOnly: true };
    }
    const verifier = VERIFIED_COMPONENTS[component];
    if (!verifier) return { ok: false, reason: 'no production verifier is registered for ' + component };
    try {
      return verifier.validate(evidence);
    } catch (error) {
      return { ok: false, reason: error.message };
    }
  }

  function createTestEvidence(component) {
    if (typeof module === 'undefined' || !module.exports) throw new Error('test evidence is unavailable in the application build');
    if (!REQUIRED.includes(component)) throw new Error('unknown readiness component: ' + component);
    return { schemaVersion: 1, component, testOnly: TEST_MARKER, note: 'Unit-test fixture only; never accepted by the application build.' };
  }

  const API = { REQUIRED: REQUIRED.slice(), VERSION, audit, validateEvidence };
  if (typeof module !== 'undefined' && module.exports) {
    API.createTestEvidence = createTestEvidence;
    module.exports = API;
  } else root.WorldSimulationReadiness = API;
})(typeof window !== 'undefined' ? window : this);
