// Enum amb Valors Hexadecimals
enum Rainbow {
    Red = '#EB1416',
    Orange = '#FFA500',
    Yellow = '#FAAB36',
    Green = '#79C314',
    Blue = '#487DE7',
    Indigo = '#4B369D',
    Violet = '#70369D'
}

function printColors(): void {

    let container = document.getElementById('rainbow-container');

    if (!container) {
        container = document.createElement('div');
        container.id = 'rainbow-container';
        
        container.style.display = 'flex';
        container.style.gap = '10px';
        container.style.padding = '20px';
        
        document.body.appendChild(container);
    }
    
    container.innerHTML = ''; 
    console.log("Generant colors...");

    const colors = Object.values(Rainbow);

    for (const colorHex of colors) {
        const div = document.createElement('div');
        
        div.style.backgroundColor = colorHex as string;
        div.style.width = '40px';
        div.style.height = '40px';
        div.style.borderRadius = '50%';
        div.style.boxShadow = '0 2px 5px rgba(0,0,0,0.3)';
        div.title = colorHex as string;

        container.appendChild(div);
        console.log(`Afegit color: ${colorHex}`);
    }
}   

printColors();