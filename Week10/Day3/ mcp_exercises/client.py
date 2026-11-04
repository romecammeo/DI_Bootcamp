
import asyncio

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

server_params = StdioServerParameters(
    command="mcp",
    args=["run", "server.py"],
    env=None
)

async def main():
    async with stdio_client(server_params) as (read, write):
        async with ClientSession(read, write) as session:
            await session.initialize()

            # Discover the server's tools
            tools = await session.list_tools()
            print("Tools:", [tool.name for tool in tools.tools])

            # Request execution of the add tool
            result = await session.call_tool(
                "add", arguments={"a": 1, "b": 7}
            )
            print("Result:", result.content)

            # Discover resource templates
            templates = await session.list_resource_templates()
            print("Resource templates:")
            print([str(t.uriTemplate) for t in templates.resourceTemplates])

            # Read a resource
            greeting = await session.read_resource("greeting://hello")
            print("Greeting:")
            print([content.text for content in greeting.contents])



            

if __name__ == "__main__":
    asyncio.run(main())
