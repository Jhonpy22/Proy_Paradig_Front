// Debug util para rastrear cambios en localStorage
export const debugLocalStorage = () => {
  // Interceptar setItem
  const originalSetItem = localStorage.setItem;
  localStorage.setItem = function(key: string, value: string) {
    console.log(`📦 localStorage.setItem("${key}", "${value}")`);
    console.trace('Stack trace:');
    return originalSetItem.call(this, key, value);
  };

  // Interceptar removeItem
  const originalRemoveItem = localStorage.removeItem;
  localStorage.removeItem = function(key: string) {
    console.log(`🗑️ localStorage.removeItem("${key}")`);
    console.trace('Stack trace:');
    return originalRemoveItem.call(this, key);
  };

  // Interceptar clear
  const originalClear = localStorage.clear;
  localStorage.clear = function() {
    console.log('🧹 localStorage.clear()');
    console.trace('Stack trace:');
    return originalClear.call(this);
  };

  console.log('🐛 LocalStorage debug activado');
};

// Función para mostrar estado actual de localStorage
export const showLocalStorageState = () => {
  console.log('📋 Estado actual de localStorage:', {
    currentUserId: localStorage.getItem('currentUserId'),
    currentPlayerName: localStorage.getItem('currentPlayerName'),
    allKeys: Object.keys(localStorage),
    allEntries: Object.fromEntries(Object.entries(localStorage))
  });
};