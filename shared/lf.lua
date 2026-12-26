-- Each interactive CMD owns a separate reply. Never evaluate file contents.
local tmp = os.getenv("TEMP")
if not tmp or not os.getpid or not clink.onprovideline then return end
local reply = path.join(tmp, "lf-return-" .. os.getpid() .. "-" .. os.time() .. ".txt")
os.setenv("ATELIER_LF_RETURN", reply)
clink.onprovideline(function()
    os.setenv("ATELIER_LF_DIR", nil)
    local f = io.open(reply, "rb")
    if not f then return end
    local dest = f:read("*a")
    f:close()
    if not os.remove(reply) then return end
    if dest and dest:match("^%a:[/\\]") and not dest:find('[%c"]') and os.isdir(dest) then
        os.setenv("ATELIER_LF_DIR", dest)
        return ' cd /d "%ATELIER_LF_DIR%"'
    end
end)
