local analysis = require("@s/analysis")
local binary = require("@s/binaryreader")

analysis.current(function(document)
    local header = binary.new(document:document_bytes(), function(offset, size)
        return document:read_bytes(offset, size)
    end)

    assert(header:bytes(0, 4) == "\x7FELF", "Expected an ELF executable")

    local class = header:uint(4, 1)
    local encoding = header:uint(5, 1)
    assert(class == 1 or class == 2, "Unsupported ELF class")
    assert(encoding == 1 or encoding == 2, "Unsupported ELF byte order")
    header.little = encoding == 1

    local word = if class == 2 then 8 else 4
    local layout = "EI_MAG:4 EI_CLASS:1 EI_DATA:1 EI_VERSION:1 EI_OSABI:1 EI_ABIVERSION:1 EI_PAD:7"
        .. " e_type:2 e_machine:2 e_version:4"
        .. string.format(" e_entry:%d e_phoff:%d e_shoff:%d", word, word, word)
        .. " e_flags:4 e_ehsize:2 e_phentsize:2 e_phnum:2 e_shentsize:2 e_shnum:2 e_shstrndx:2"

    local size = header:struct(0, layout, "ELF", 1)
    assert(header:uint(24 + word * 3 + 4, 2) == size, "Unexpected ELF header size")
    analysis.annotate(document, header.marks, { title = "ELF header" })
end)
