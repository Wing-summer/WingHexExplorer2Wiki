local bytes = require("@s/bytes")
local File = filesystem.file
local paths = { "elf-signature.bin", "elf-signature-edited.bin" }

for _, path in ipairs(paths) do
    local input = File.new(path)
    assert(input:open(File.OpenModeFlag.ReadOnly), "Cannot open " .. path)
    local signature = input:read(4)
    input:close()

    assert(#signature == 4, "Incomplete signature in " .. path)
    print(path .. "\t" .. bytes.to_hex(signature) .. "\n")
end
