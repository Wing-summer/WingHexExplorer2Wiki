local analysis = require("@s/analysis")
local bytes = require("@s/bytes")

analysis.current(function(document)
    local magic = document:read_bytes(0, 4)
    assert(magic == "\x7FELF", "Open the Linux WingHexExplorer2 executable")
    print("Header: " .. bytes.to_hex(magic))
end)
