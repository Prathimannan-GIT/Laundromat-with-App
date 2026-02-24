import os

root_dir = r"c:\Users\prath\OneDrive\Desktop\Websites\Laundromat with App"

replacements = {
    "#00B4D8": "var(--primary)",
    "#48CAE4": "var(--secondary)",
    "#90E0EF": "var(--primary-light)",
    "#0096C7": "var(--primary-dark)"
}

for filename in os.listdir(root_dir):
    if filename.endswith(".html"):
        filepath = os.path.join(root_dir, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        new_content = content
        for hex_color, var_color in replacements.items():
            new_content = new_content.replace(f'"{hex_color}"', f'"{var_color}"')
            new_content = new_content.replace(f':{hex_color}', f':{var_color}')
            new_content = new_content.replace(f' {hex_color}', f' {var_color}')
        
        if new_content != content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(new_content)
                print(f"Updated {filename}")

# Also check components folder
comp_dir = os.path.join(root_dir, "components")
if os.path.exists(comp_dir):
    for filename in os.listdir(comp_dir):
        if filename.endswith(".html"):
            filepath = os.path.join(comp_dir, filename)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
            
            new_content = content
            for hex_color, var_color in replacements.items():
                new_content = new_content.replace(f'"{hex_color}"', f'"{var_color}"')
                new_content = new_content.replace(f':{hex_color}', f':{var_color}')
                new_content = new_content.replace(f' {hex_color}', f' {var_color}')
            
            if new_content != content:
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                    print(f"Updated component {filename}")
