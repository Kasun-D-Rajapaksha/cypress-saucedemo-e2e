/// <reference types="cypress" />
/// <reference types="@cypress/grep" />

import 'cypress-mochawesome-reporter/register'
import './commands'

const registerCypressGrep = require('@cypress/grep') as () => void
registerCypressGrep()
