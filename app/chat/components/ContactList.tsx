import { NavLink, useParams } from "react-router"
import { Button } from "~/components/ui/button"
import { ScrollArea } from "~/components/ui/scroll-area"
import type { Client } from "../interfaces/chat.interface"

interface Props {
  clients: Client[];
}

export const ContactList = ({ clients }: Props) => {  

  const { id } = useParams();
  

  return (
    <ScrollArea className="h-[calc(100vh-130px)]">
      <div className="space-y-4 p-4">
        <div className="space-y-1">
          <h3 className="px-2 text-sm font-semibold">Contacts</h3>
          <div className="space-y-1">
            {
              clients.map(client => (
                <NavLink 
                  key={client.id} 
                  to={`/chat/client/${client.id}`} 
                  className={({ isActive, isPending }) => 
                    `flex items-center p-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors ${
                      isActive 
                        ? 'bg-gray-200 text-black'
                        : isPending 
                          ? 'bg-gray-100 text-gray-500 underline'
                          : 'text-gray-700 hover:text-black'
                    }`
                  }
                >
                  <div className={`h-6 w-6 rounded-full  mr-2 flex-shrink-0 flex items-center justify-center text-white text-xs ${
                    id === client.id 
                      ? 'bg-blue-700'
                      : 'bg-blue-400'
                  }`}>
                    {client.name.charAt(0).toUpperCase() + client.name.charAt(1)}
                  </div>
                  <span className={
                    id === client.id 
                      ? 'text-black font-semibold'
                      : 'text-gray-500 font-normal'
                  }>{client.name}</span>
                </NavLink>
              ))
            }
          </div>
        </div>
        <div className="pt-4 border-t mt-4">
          <h3 className="px-2 text-sm font-semibold mb-1">Recent</h3>
          <Button variant="ghost" className="w-full justify-start">
            <div className="h-6 w-6 rounded-full bg-gray-500 mr-2 flex-shrink-0 flex items-center justify-center text-white text-xs">
              TM
            </div>
            Thomas Miller
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            <div className="h-6 w-6 rounded-full bg-red-500 mr-2 flex-shrink-0 flex items-center justify-center text-white text-xs">
              SB
            </div>
            Sarah Brown
          </Button>
        </div>
      </div>
    </ScrollArea>
  )
}
