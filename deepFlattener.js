/**
 * Exercise: Deep Object Flattener
 * Description: Recursively flattens a nested object, converting nested keys 
 * into dot-notation paths (e.g., { user: { name: "Anna" } } becomes { "user.name": "Anna" }).
 * Handles nested objects and primitive values while preserving arrays or other types.
 */

function flattenObject(obj, parentKey = '', result = {}) {
    for (let key in obj) {
        if (!obj.hasOwnProperty(key)) continue;

        const newKey = parentKey ? `${parentKey}.${key}` : key;

        if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
            flattenObject(obj[key], newKey, result);
        } else {
            result[newKey] = obj[key];
        }
    }
    return result;
}

// Example usage:
const nestedObj = {
    user: {
        id: 42,
        profile: {
            name: "Mariam",
            active: true
        }
    },
    settings: {
        theme: "dark"
    }
};

console.log(flattenObject(nestedObj));
// Output:
// {
//   "user.id": 42,
//   "user.profile.name": "Mariam",
//   "user.profile.active": true,
//   "settings.theme": "dark"
// }
