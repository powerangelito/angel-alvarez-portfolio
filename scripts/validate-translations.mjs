import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const localesPath = fileURLToPath(new URL('../src/locales/', import.meta.url));

const referenceLanguage = 'es';
const targetLanguage = 'en';

const errors = [];

function getNamespaces(language) {
  return readdirSync(join(localesPath, language))
    .filter((file) => file.endsWith('.json'))
    .sort();
}

function readTranslations(language, namespace) {
  const filePath = join(localesPath, language, namespace);
  const content = readFileSync(filePath, 'utf8');

  return JSON.parse(content.replace(/^\uFEFF/, ''));
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function validateStructure(value, path) {
  if (isObject(value)) {
    for (const [key, child] of Object.entries(value)) {
      validateStructure(child, `${path}.${key}`);
    }

    return;
  }

  if (typeof value !== 'string') {
    errors.push(`${path}: expected a string or object.`);
    return;
  }

  if (value.trim().length === 0) {
    errors.push(`${path}: empty translation.`);
  }
}

function compareTranslations(reference, target, path = '') {
  if (isObject(reference) && isObject(target)) {
    const referenceKeys = Object.keys(reference);
    const targetKeys = Object.keys(target);

    for (const key of referenceKeys) {
      const currentPath = path ? `${path}.${key}` : key;

      if (!Object.hasOwn(target, key)) {
        errors.push(`Missing key: ${currentPath}`);
        continue;
      }

      compareTranslations(reference[key], target[key], currentPath);
    }

    for (const key of targetKeys) {
      const currentPath = path ? `${path}.${key}` : key;

      if (!Object.hasOwn(reference, key)) {
        errors.push(`Unexpected key: ${currentPath}`);
      }
    }

    return;
  }

  if (typeof reference !== 'string' || typeof target !== 'string') {
    errors.push(`Structure mismatch: ${path}`);
  }
}

function validateTranslations() {
  const referenceNamespaces = getNamespaces(referenceLanguage);
  const targetNamespaces = getNamespaces(targetLanguage);

  if (referenceNamespaces.length === 0) {
    errors.push('No reference namespaces found.');
  }

  for (const namespace of referenceNamespaces) {
    if (!targetNamespaces.includes(namespace)) {
      errors.push(`Missing namespace: ${targetLanguage}/${namespace}`);
      continue;
    }

    const reference = readTranslations(referenceLanguage, namespace);
    const target = readTranslations(targetLanguage, namespace);

    if (!isObject(reference) || !isObject(target)) {
      errors.push(`${namespace}: expected a JSON object.`);
      continue;
    }

    validateStructure(reference, `${referenceLanguage}/${namespace}`);
    validateStructure(target, `${targetLanguage}/${namespace}`);

    compareTranslations(reference, target, namespace.replace('.json', ''));
  }

  for (const namespace of targetNamespaces) {
    if (!referenceNamespaces.includes(namespace)) {
      errors.push(`Unexpected namespace: ${targetLanguage}/${namespace}`);
    }
  }

  if (errors.length > 0) {
    console.error('\nTranslation validation failed:\n');

    for (const error of errors) {
      console.error(`- ${error}`);
    }

    console.error(`\n${errors.length} error(s) found.\n`);

    process.exitCode = 1;
    return;
  }

  console.log('\nTranslation validation successful.');
  console.log(`Languages: ${referenceLanguage}, ${targetLanguage}`);
  console.log(`Namespaces: ${referenceNamespaces.length}`);

  for (const namespace of referenceNamespaces) {
    console.log(`- ${namespace}`);
  }

  console.log('\nAll translation structures are consistent.\n');
}

try {
  validateTranslations();
} catch (error) {
  console.error('Translation validation error:', error.message);
  process.exitCode = 1;
}
