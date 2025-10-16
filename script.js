// Custom Select Dropdown
document.addEventListener('DOMContentLoaded', function() {
    const selectWraps = document.querySelectorAll('.select-wrap');
    
    selectWraps.forEach(wrap => {
        const select = wrap.querySelector('select');
        if (!select) return;
        
        // Create custom dropdown
        const customSelect = document.createElement('div');
        customSelect.className = 'custom-select';
        
        // Create selected display
        const selected = document.createElement('div');
        selected.className = 'custom-select__selected';
        selected.textContent = select.options[select.selectedIndex].text;
        
        // Create dropdown arrow
        const arrow = document.createElement('span');
        arrow.className = 'custom-select__arrow';
        selected.appendChild(arrow);
        
        // Create options list
        const optionsList = document.createElement('div');
        optionsList.className = 'custom-select__options';
        
        // Add options (skip first if it's a disabled placeholder)
        Array.from(select.options).forEach((option, index) => {
            // Skip first option if it's disabled and selected (placeholder)
            if (index === 0 && option.disabled && option.selected) {
                return;
            }
            
            const optionDiv = document.createElement('div');
            optionDiv.className = 'custom-select__option';
            optionDiv.textContent = option.text;
            optionDiv.dataset.value = option.value;
            optionDiv.dataset.index = index;
            
            if (option.disabled) {
                optionDiv.classList.add('custom-select__option--disabled');
            }
            
            if (option.selected && index !== 0) {
                optionDiv.classList.add('custom-select__option--selected');
            }
            
            optionDiv.addEventListener('click', function() {
                if (option.disabled) return;
                
                // Update native select
                select.selectedIndex = index;
                select.dispatchEvent(new Event('change', { bubbles: true }));
                
                // Update custom select
                selected.childNodes[0].textContent = option.text;
                
                // Update selected class
                optionsList.querySelectorAll('.custom-select__option').forEach(opt => {
                    opt.classList.remove('custom-select__option--selected');
                });
                optionDiv.classList.add('custom-select__option--selected');
                
                // Close dropdown
                customSelect.classList.remove('custom-select--open');
            });
            
            optionsList.appendChild(optionDiv);
        });
        
        customSelect.appendChild(selected);
        customSelect.appendChild(optionsList);
        
        // Toggle dropdown
        selected.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Close other dropdowns
            document.querySelectorAll('.custom-select--open').forEach(sel => {
                if (sel !== customSelect) {
                    sel.classList.remove('custom-select--open');
                }
            });
            
            customSelect.classList.toggle('custom-select--open');
        });
        
        // Hide native select
        select.style.display = 'none';
        
        // Insert custom select
        wrap.appendChild(customSelect);
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function() {
        document.querySelectorAll('.custom-select--open').forEach(sel => {
            sel.classList.remove('custom-select--open');
        });
    });
});
